import { GoogleGenAI } from "@google/genai";
import puppeteer from "puppeteer";
import z from "zod";

const interviewReportSchema = z.object({
  matchScore: z.number().describe("A score between 0 and 100 indicating how well the candidate's profile matches the job description."),
  technicalQuestions: z.array(z.object({
    question: z.string().describe("The technical question that can be asked in the interview."),
    intention: z.string().describe("The intention of the interviewer behind asking this question."),
    answer: z.string().describe("How to answer this question, including key points and approach."),
  })),
  behavioralQuestions: z.array(z.object({
    question: z.string().describe("The behavioral question that can be asked in the interview."),
    intention: z.string().describe("The intention of the interviewer behind asking this question."),
    answer: z.string().describe("How to answer this question, including key points and approach."),
  })),
  skillGaps: z.array(z.object({
    skill: z.string().describe("A skill the candidate is lacking."),
    severity: z.enum(["low", "medium", "high"]).describe("The severity of the skill gap."),
  })),
  preparationPlan: z.array(z.object({
    day: z.number().describe("The day number in the preparation plan, starting from 1."),
    focus: z.string().describe("The main focus for this day."),
    tasks: z.array(z.string()).describe("The tasks to complete on this day."),
  })),
  title: z.string().describe("The title of the job for which the report is generated."),
});

function createAI() {
  const apiKey = process.env.GOOGLE_GENAI_API_KEY;
  if (!apiKey) {
    throw new Error("GOOGLE_GENAI_API_KEY must be set.");
  }

  return new GoogleGenAI({ apiKey });
}

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
  const prompt = `Generate an interview report for a candidate with the following details:
Resume: ${resume}
Self Description: ${selfDescription}
Job Description: ${jobDescription}`;

  const response = await createAI().models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseJsonSchema: z.toJSONSchema(interviewReportSchema, { target: "draft-7" }),
    },
  });

  return JSON.parse(response.text);
}

async function generatePdfFromHtml(htmlContent) {
  const browser = await puppeteer.launch();
  try {
    const page = await browser.newPage();
    await page.setContent(htmlContent, { waitUntil: "networkidle0" });
    return await page.pdf({
      format: "A4",
      margin: {
        top: "20mm",
        bottom: "20mm",
        left: "15mm",
        right: "15mm",
      },
    });
  } finally {
    await browser.close();
  }
}

async function generateResumePdf({ resume, selfDescription, jobDescription }) {
  const resumePdfSchema = z.object({
    html: z.string().describe("HTML content for the generated resume."),
  });
  const prompt = `Generate a professional, ATS-friendly, one-to-two-page resume for a candidate with the following details:
Resume: ${resume}
Self Description: ${selfDescription}
Job Description: ${jobDescription}
Return a JSON object with one field, "html", containing the resume HTML.`;

  const response = await createAI().models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseJsonSchema: z.toJSONSchema(resumePdfSchema, { target: "draft-7" }),
    },
  });

  const { html } = JSON.parse(response.text);
  return generatePdfFromHtml(html);
}

export {
  generateInterviewReport,
  generateResumePdf,
  interviewReportSchema,
};
