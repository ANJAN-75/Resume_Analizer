const mongoose=require("mongoose")
async function connectDB(){
   try{
     await mongoose.connect(process.env.MONGO_URL)
    console.log("connect to database")
   }
   catch(e){
    console.log(e)
   }

}

module.exports=connectDB