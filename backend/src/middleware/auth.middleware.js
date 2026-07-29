const jwt=require("jsonwebtoken")
const BlacklistModel = require("../models/blacklist.model.js");
async function authUser(req,res,next) {
    const token = req.cookies.token
    if(!token){
        return res.status(401).json({
            message:"unauthorized access"
        })
    }
    const isTokenBlacklisted=await BlacklistModel.findOne({token})
    if(isTokenBlacklisted){
        return res.status(401).json({
            message:"token is invalid"
        })
    }
    try{
        const decoded=jwt.verify(token,process.env.JWT_SECRET)
        req.user=decoded
        next()
    }catch(e){
        return res.status(401).json({
            message:"invalid token "
        })
    }
}

module.exports=authUser