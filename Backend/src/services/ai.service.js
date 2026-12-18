import { GoogleGenAI } from "@google/genai";
import z from "zod";
import {
  resume as defaultResume,
  selfDescription as defaultSelfDescription,
  jobDescription as defaultJobDescription,
} from "./temp.js";

const interviewReportSchema=z.object({
  technicalQuestions: z.array(z.object({
    question: z.string().describe("The technical question that can be  asked during the interview."),
    answer: z.string().describe(" How to answer the question ,what points to cover in the answer,what approach to take etc ."),
    intention: z.string().describe("The intention behind the question, such as assessing problem-solving skills or understanding of a specific technology."),
    topic: z.string().describe("The topic or subject area that the question relates to, such as algorithms, data structures, or a specific programming language."),
  })),
  behaviorialQuestions: z.array(z.object({
    question: z.string().describe("The behavioral question that can be asked during the interview."),
    answer: z.string().describe("How to answer the question, what points to cover in the answer, what approach to take etc."),
    intention: z.string().describe("The intention behind the question, such as assessing teamwork, communication skills, or cultural fit."),
  })),
  skillGaps: z.array(z.object({
    skill: z.string().describe("The specific skill that the candidate is lacking or needs improvement in."),
    importance: z.enum(["low","medium","high"]).describe("The level of importance of the skill gap, indicating how critical it is for the candidate's success in the role."),
    reason: z.string().describe("The reason why the skill gap is important, explaining how it impacts the candidate's ability to perform in the role."),
  })),
  preperationPlan: z.string().describe("A detailed plan for the candidate to prepare for the interview, including recommended resources, study materials, and practice exercises."),

  matchScore: z.number().min(0).max(100).default(0).describe("A score indicating how well the candidate's resume and self-description match the job description, with 0 being a poor match and 100 being an excellent match."),
});

async function generateInterviewReport(
  candidateResume = defaultResume,
  candidateDescription = defaultSelfDescription,
  candidateJobDescription = defaultJobDescription,
){
  const apiKey = process.env.GOOGLE_GENAI_API_KEY;
  if (!apiKey) {
    throw new Error("GOOGLE_GENAI_API_KEY must be set to generate an interview report.");
  }

  const ai = new GoogleGenAI({ apiKey });
  const prompt = `generate an interview report for the candidate based on the following information:
Resume: ${candidateResume}
Self Description: ${candidateDescription}
Job Description: ${candidateJobDescription},
The interview report should include:
1. A list of technical questions that can be asked during the interview, along with suggested answers, the intention behind each question, and the topic it relates to.
2. A list of behavioral questions that can be asked during the interview, along with suggested answers and the intention behind each question.
3. A list of skill gaps that the candidate may have, along with the importance of each skill gap and the reason why it is important.
4. A detailed preparation plan for the candidate to prepare for the interview, including recommended resources, study materials, and practice exercises.
5. A match score indicating how well the candidate's resume and self-description match the job description, with 0 being a poor match and 100 being an excellent match.`
  const response=await ai.models.generateContent({
    model: "gemini-3.5-flash",
    contents: prompt,
    config:{
      responseMimeType:"application/json",
      responseJsonSchema:z.toJSONSchema(interviewReportSchema, { target: "draft-7" }),
    }
  
})
  return JSON.parse(response.text);
}
export {generateInterviewReport, interviewReportSchema};




