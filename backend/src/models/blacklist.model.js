const mongoose=require("mongoose")

const tokeBlacklistSchema=new mongoose.Schema({
    token:{
        type:String,
        required:[true,"token is needed for blacklisting token "]
    }
},
{timestamps:true}
)


const tokenBlacklistModel=mongoose.model("blacklistToken",tokeBlacklistSchema)

module.exports=tokenBlacklistModel