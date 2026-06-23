const pdfParse = require("pdf-parse");
const generateInterviewReport = require('../services/geminiService.js')

const interviewController = {
    generateInterviewReportController: async (req, res) => {
        const resumeFile = req.file;
        const resumeContent = pdfParse(req.file.buffer);
        const { selfDescription, jobDescription } = req.body;

    }
}

module.exports = interviewController;