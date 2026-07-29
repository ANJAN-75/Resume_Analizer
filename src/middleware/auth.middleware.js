const jwt=require("jsonwebtoken")
async function authUser(req,res,next) {
    const token = req.cookies.token
    if(!token){
        return res.status(401).json({
            message:"unauthorized access"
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