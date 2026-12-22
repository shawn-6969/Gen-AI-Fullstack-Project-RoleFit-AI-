import { PDFParse } from "pdf-parse";
import InterviewReport from "../models/interviewReport.model.js";
import { generateInterviewReport } from "../services/ai.service.js";

/**
 * @description Controller to generate interview report based on user self description, resume and job description.
 */
async function generateInterviewReportController(req, res) {
    const parser = new PDFParse({
        data: req.file.buffer,
        standardFontDataUrl: new URL("../standard_fonts/", import.meta.resolve("pdfjs-dist")).href,
    })
    let resumeContent
    try {
        resumeContent = await parser.getText()
    } finally {
        await parser.destroy()
    }
    const { selfDescription, jobDescription } = req.body

    const interViewReportByAi = await generateInterviewReport({
        resume: resumeContent.text,
        selfDescription,
        jobDescription
    })
        const interviewReport = await InterviewReport.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription,
        ...interViewReportByAi
    })

    res.status(201).json({
        message: "Interview report generated successfully.",
        interviewReport
    })

}

export {
  generateInterviewReportController,
};
