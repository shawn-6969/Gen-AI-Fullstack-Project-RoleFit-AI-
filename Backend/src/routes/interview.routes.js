import express from "express";
import authUser from "../middlewares/auth.middlewares.js";
import upload from "../middlewares/file.middleware.js";
import {
  generateInterviewReportController,
  getInterviewReportController,
  getAllInterviewReportsController
} from "../controllers/interview.controller.js";


const interviewRouter = express.Router()
/**
 * @route POST /api/interview/
 * @description generate new interview report on the basis of user self description,resume pdf and job description.
 * @access private
 */
interviewRouter.post("/", authUser, upload.single("resume"), generateInterviewReportController)

/**
 * @route GET /api/interview/report/:interviewId
 * @description get the interview report on the basis of interviewId.
 * @access private
 */
interviewRouter.get("/report/:interviewId", authUser, getInterviewReportController)

/** 
 * @route GET /api/interview/
 * @description get all the interview reports of the logged in user.
 * @access private
 */
interviewRouter.get("/", authUser, getAllInterviewReportsController)



export default interviewRouter;
