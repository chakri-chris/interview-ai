const express = require('express');
const router = express.Router();
const auth = require("../middlewares/authMiddleware.js");
const upload = require("../middlewares/file.middleware.js");
const interviewReport = require("../controller.js/interviewController.js")

/**
 * @Post route
 * @description it takes resume pdf , job description , seld intro and generates interview report of the user
 * @access private
 */
router.post("/", auth, upload.single("resume"), interviewReport.generateInterviewReport);

module.exports = router;