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
/**
 * 
@description Controller to get interview report based on interviewId. 
 */
async function getInterviewReportController(req, res) {
    const { interviewId } = req.params
    const interviewReport = await InterviewReport.findById(interviewId)
    if(!interviewReport){
        return res.status(404).json({
            message: "Interview report not found."
        })
    }
    res.status(200).json({
        message: "Interview report fetched successfully.",
        interviewReport
    })
}
/**
 * @description Controller to get all interview reports of the logged in user. 
 */

async function getAllInterviewReportsController(req, res) {
    const interviewReports = await InterviewReport.find({ user: req.user.id }).sort({ createdAt: -1 }).select("-resume -selfDescription -jobDescription-technicalQuestions -behavioralQuestions -skillGaps -preparationPlan")
    res.status(200).json({
        message: "Interview reports fetched successfully.",
        interviewReports
    })
}


export {
  generateInterviewReportController,
  getInterviewReportController,
  getAllInterviewReportsController
};
