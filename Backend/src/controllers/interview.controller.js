import { PDFParse } from "pdf-parse";
import InterviewReport from "../models/interviewReport.model.js";
import { generateInterviewReport, generateResumePdf } from "../services/ai.service.js";

async function generateInterviewReportController(req, res) {
  if (!req.file) {
    return res.status(400).json({ message: "A resume PDF is required." });
  }

  const parser = new PDFParse({ data: req.file.buffer });
  let resume;
  try {
    const resumeContent = await parser.getText();
    resume = resumeContent.text;
  } finally {
    await parser.destroy();
  }

  const { selfDescription, jobDescription } = req.body;
  const reportData = await generateInterviewReport({
    resume,
    selfDescription,
    jobDescription,
  });

  const interviewReport = await InterviewReport.create({
    user: req.user.id,
    resume,
    selfDescription,
    jobDescription,
    ...reportData,
  });

  return res.status(201).json({
    message: "Interview report generated successfully.",
    interviewReport,
  });
}

async function getInterviewReportByIdController(req, res) {
  const interviewReport = await InterviewReport.findOne({
    _id: req.params.interviewId,
    user: req.user.id,
  });

  if (!interviewReport) {
    return res.status(404).json({ message: "Interview report not found." });
  }

  return res.status(200).json({
    message: "Interview report fetched successfully.",
    interviewReport,
  });
}

async function getAllInterviewReportsController(req, res) {
  const interviewReports = await InterviewReport.find({ user: req.user.id })
    .sort({ createdAt: -1 })
    .select("-resume -selfDescription -jobDescription -__v -technicalQuestions -behavioralQuestions -skillGaps -preparationPlan");

  return res.status(200).json({
    message: "Interview reports fetched successfully.",
    interviewReports,
  });
}

async function generateResumePdfController(req, res) {
  const { interviewReportId } = req.params;
  const interviewReport = await InterviewReport.findOne({
    _id: interviewReportId,
    user: req.user.id,
  });

  if (!interviewReport) {
    return res.status(404).json({ message: "Interview report not found." });
  }

  const { resume, jobDescription, selfDescription } = interviewReport;
  const pdfBuffer = await generateResumePdf({ resume, jobDescription, selfDescription });

  res.set({
    "Content-Type": "application/pdf",
    "Content-Disposition": `attachment; filename=resume_${interviewReportId}.pdf`,
  });

  return res.send(pdfBuffer);
}

export {
  generateInterviewReportController,
  getInterviewReportByIdController,
  getAllInterviewReportsController,
  generateResumePdfController,
};
