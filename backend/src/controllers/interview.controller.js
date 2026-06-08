const pdfParse = require('pdf-parse');
const  invokeGeminiAi  = require('../services/ai.service');
const InterviewReport = require('../models/interviewReport.model');


exports.generateInterviewReport = async (req, res) => {
    try {
        const { selfDescription, jobDescription } = req.body;
        const resumeFile = req.file;
        const resumeBuffer = resumeFile.buffer;

        // Parse the PDF resume to extract text
        const resumeData = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText();
        const resume = resumeData.text;
       
        const interViewReportByAi = await invokeGeminiAi({ resume, selfDescription, jobDescription });
        const {  technicalQuestions, behavioralQuestions, skillGaps, preparationPlan, title } = interViewReportByAi;
         console.log("Interview report generated:", technicalQuestions, behavioralQuestions, skillGaps, preparationPlan, title);
      
    //     const interviewReport = await interviewReportModel.create({
    //     user: req.user.id,
    //     resume: resumeContent.text,
    //     selfDescription,
    //     jobDescription,
    //     ...interViewReportByAi
    // });
        
        // console.log(interviewReport);   
        // console.log("Report generated successfully");

        res.status(201).json({
            message: "Interview report generated successfully",
            // report: newReport
            // matchScore,
            technicalQuestions,
            behavioralQuestions,
            skillGaps,
            preparationPlan,
            title
        });
        // res.status(201).json(interviewReport);
    } catch (error) {
        console.error("Error generating interview report:", error);
        res.status(500).json({ message: "Failed to generate interview report", error: error.message });
    }
};
