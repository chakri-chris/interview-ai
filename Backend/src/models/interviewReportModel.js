const mongoose = require('mongoose');

/**
 * - job description Schema
 * - resume text
 * - self description
 * 
 * - matchScore:{} 
 * 
 * ------ Now what we provide to user as response
 * - Techinical questions: [{
    *  question: String,
    * intention: String,
    * answer: String
 * }]
 * - Behavioral questions: [{
    *  question: String,
    * intention: String,
    * answer: String
 * }]
 * - skill gaps: [{
 *  skill: String,
 *  severity: String,
 *  enum: ['low', 'medium', 'high']
 * }]
 * - preparation plan: [{
 *      day: Number,
 *     focus: String,
 *     tasks: [String]
 * }] -- multiple plans with different timelines (1 week, 2 weeks, 1 month)
 * - 
 */

const technicalQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, 'Technical question is required']
    },
    intention: {
        type: String,
        required: [true, 'Intention is required']
    },
    answer: {
        type: String,
        required: [true, 'Answer is required']
    }
},{
    _id: false
})

const behavioralQuestionSchema = new mongoose.Schema({
    question: {
        type: String,
        required: [true, 'Behavioral question is required']
    },
    intention: {
        type: String,
        required: [true, 'Intention is required']
    },
    answer: {
        type: String,
        required: [true, 'Answer is required']
    }
},{
    _id: false
})

const skillGapSchema = new mongoose.Schema({
    skill: {
        type: String,
        required: [true, 'Skill is required']
    },
    severity: {
        type: String,
        required: [true, 'Severity is required'],
        enum: ['low', 'medium', 'high']
    }
},{
    _id: false
})

const preparationPlanSchema = new mongoose.Schema({
    day: {
        type: Number,
        required: [true, 'Day is required']
    },
    focus: {
        type: String,
        required: [true, 'Focus is required']
    },
    tasks: [{
        type: String,
        required: [true, 'Task is required']
    }]
},{
    _id: false
})
const interviewReportSchema = new mongoose.Schema({
    jobDescription:{
        type: String,
        required: [true, 'Job description is required']
    },
    resume:{
        type: String,
    },
    selfDescription:{
        type: String,
    },
    matchScore:{
        type: Number,
        min: 0,
        max: 100,
    },
    technicalQuestions:[technicalQuestionSchema],
    behavioralQuestions:[behavioralQuestionSchema],
    skillGaps:[skillGapSchema],
    preparationPlans:[preparationPlanSchema],
})

const InterviewReport = mongoose.model('InterviewReport', interviewReportSchema);

module.exports = InterviewReport;