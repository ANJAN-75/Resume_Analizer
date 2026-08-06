const express = require("express");
const cors=require("cors")
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))
//require all router
const authRouter = require("./routes/auth.routes");
const interviewRouter=require("./routes/interview.routes")


/**
 * @description using for Auth apis
 */
app.use("/api/auth", authRouter);
/**
 * @description using for interview api
 */
app.use("/api/interview",interviewRouter)

module.exports = app;
