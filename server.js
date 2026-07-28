require("dotenv").config()
const app=require("./src/app.js")
const connectDB=require("./src/config/database.js")

connectDB() 

app.listen(3000,()=>{
    console.log("app is listning on port 3000")
    

})
app.get("/",(req,res)=>{
    res.send("welcome")

})
