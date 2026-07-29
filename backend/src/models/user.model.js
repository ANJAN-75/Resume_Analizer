const mongoose=require("mongoose")

const userSchema=new mongoose.Schema({
    username:{
        type:String,
        unique:[true,"username must be unique"],
        required:true
    },
    email:{
        type:String,
        unique:[true,"already account exist with this email address"],
        required:true
    },
    password:{
        type:String,
        required:true,
        select: false,
    }
})

const UserModel=mongoose.model("users",userSchema)

module.exports=UserModel