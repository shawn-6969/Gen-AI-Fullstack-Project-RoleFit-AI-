const mongoose=require("mongoose");
/**
 * -job description
 * -resume text
 * -self description
 * 
 * -Technical questions:[{
 * question:"",answer:"",intention:"",topic:""}]
 * -Behavioral questions:[{
 * question:"",answer:"",intention:""}]
 * -skill gaps:[{
 * skill:"",importance:"",reason:""}]
 * -preparation plan:[{ day:"",task:[strings],resources:""}]
 */
const preparationPlanSchema=new mongoose.Schema({
  day: {
    type: Number,
    required: true
  },
  task: [{
    type: String,
    required: true
  }],
  resources: {
    type: String,
    required: true
  }
},{ _id: false });

const behavioralQuestionSchema=new mongoose.Schema({
  question: {
    type: String,
    required: true
  },
  answer: { 
    type: String,
    required: true
  },
  intention: {
    type: String,
    required: true
  }
},{ _id: false });

const skillGapSchema=new mongoose.Schema({
  skill: {
    type: String, 
    required: true
  },
  importance: { 
type:string,
enum:["low","medium","high"],
required:true
  },  
  reason: {
    type: String,
    required: true
  }
},{ _id: false });


const technicalQuestionSchema=new mongoose.Schema({
  question: {
    type: String,
    required: true
  },
  answer: {
    type: String,
    required: true
  },
  intention: {
    type: String,
    required: true
  },
  topic: {
    type: String,
    required: true
  }
},{ _id: false });

const interviewReportSchema=new mongoose.Schema({
  jobDescription: {
    type: String,
    required: true 
  },
  matchScore:{
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  resumeText: {
    type: String,
    
  },
  selfDescription: {
    type: String,
    
  },
  technicalQuestions: [technicalQuestionSchema],
  behavioralQuestions: [behavioralQuestionSchema],
  skillGaps: [skillGapSchema],
  preparationPlan: [preparationPlanSchema]
},{ timestamps: true });

const InterviewReport = mongoose.model("InterviewReport", interviewReportSchema); 
export default InterviewReport; 
