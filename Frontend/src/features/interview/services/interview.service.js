import axios from "axios";

const api= axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true,
});

/**
 * @description API call to generate interview report based on user self description,resume pdf and job description.
 */
export const generateInterviewReport = async ({selfDescription, jobDescription, resume}) => {
    const formData = new FormData();
    formData.append("selfDescription", selfDescription);
    formData.append("jobDescription", jobDescription);
    formData.append("resume", resume);
    const response = await api.post("/api/interview/", formData,{
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
};
/**
 * @description API call to get interview report based on interviewId. 
 */

export const getInterviewReport = async (interviewId) => {
    const response = await api.get(`/api/interview/report/${interviewId}`);
    return response.data;
}
/**
 * @description API call to get all interview reports of the logged in user. 
 */


export const getAllInterviewReports = async () => {
    const response = await api.get("/api/interview/");
    return response.data;
}