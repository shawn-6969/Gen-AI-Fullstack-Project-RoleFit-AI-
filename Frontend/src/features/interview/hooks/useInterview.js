import {getInterviewReport,generateInterviewReport,getAllInterviewReports} from "../services/interview.service.js";

import {useContext, useState} from "react";
import {InterviewContext} from "../interview.context.jsx"; 

export const useInterview = () => {
  const context = useContext(InterviewContext);
  if(!context){
    throw new Error("useInterview must be used within an InterviewProvider");
  }
  const {loading,setLoading,report,setReport,reports,setReports} = context;
  
  const generateReport = async ({selfDescription, jobDescription, resume}) => {
    setLoading(true); 
    try { 
      const report = await generateInterviewReport({selfDescription, jobDescription, resume});
      setReport(report);
      return report;
    } catch (error) {
      console.error("Error generating interview report:", error);
    } finally {
      setLoading(false);
    } 
  };
  
  const getReportbyId = async (reportId) => {   
    setLoading(true);
    try {
      const report = await getInterviewReport(reportId);  
      setReport(report);
      return report;
    } catch (error) {
      console.error("Error fetching interview report:", error);
    } finally {
      setLoading(false);
    }
  };

  const getAllReports = async () => {
    setLoading(true); 
    try {
      const allReports = await getAllInterviewReports();  
      setReports(allReports);
      return allReports;
    } catch (error) {
      console.error("Error fetching all interview reports:", error);
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    report,
    reports,
    generateReport,
    getReportbyId,
    getAllReports
  };
}