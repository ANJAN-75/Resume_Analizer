const { PDFParse } = require('pdf-parse');
const genarateInterviewReport=require("../services/ai.services.js")
const interviewReportModel=require("../models/interview.model.js")
/**
 * @name generateInterViewReportController
 * @description this controller create interviewReport from Ai
 */

async function generateInterViewReportController(req,res){
    const resume=req.file
    const resumeContent=await (new PDFParse(Uint8Array.from(req.file.buffer))).getText()
    const {jobDescription,selfDescription}=req.body

    const interViewReportByAi=await genarateInterviewReport({
        resume:resumeContent.text,
        selfDescription,
        jobDescription
    })
    console.log(interViewReportByAi)
    const interViewReport=await interviewReportModel.create({
        user:req.user.id,
        resume:resumeContent.text,
        selfDescription,
        jobDescription,
        ...interViewReportByAi
    })
    
    res.status(201).json({
        message:"interviewReport genarated sucessfully",
        interViewReport
    })

}

module.exports={generateInterViewReportController}