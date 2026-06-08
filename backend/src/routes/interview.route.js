const express = require('express');
const interviewRouter = express.Router();
const { generateInterviewReport } = require('../controllers/interview.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const upload = require('../middlewares/file.middleware');

// Protected route to generate interview report

/**
 * @route POST /api/interview/generate-report
 * @desc Generate interview report based on candidate profile and job description
 * @access Private
 */

interviewRouter.post('/generate-report', authMiddleware, upload.single("resume") ,generateInterviewReport);

module.exports = interviewRouter;