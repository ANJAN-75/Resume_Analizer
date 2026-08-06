const express=require("express")
const authUser=require("../middleware/auth.middleware.js")
const upload=require("../middleware/file.midddleware.js")
const {generateInterViewReportController} =require("../controller/interview.controller.js")
const interviewRouter=express.Router()


/**
 * @route POST /api/interview/
 * @description its take resume-file,jobdescription and selfdescription and give this to the ai 
 * @access Private
 */
interviewRouter.post("/",authUser,upload.single("resume"),generateInterViewReportController)

module.exports=interviewRouter
