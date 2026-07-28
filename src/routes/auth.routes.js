const exprees=require("express");
const {registerController, loginController}=require("../controller/auth.controller.js")

const authRouter=exprees.Router()


/**
 * @route /api/auth/register
 * @description take username,email,password from req.body
 * @access Public
 */

authRouter.post("/register",registerController)
/**
 * @route /api/auth/login
 * @description take email,password from req.body
 * @access Public
 */

authRouter.post("/login",loginController)


module.exports=authRouter
