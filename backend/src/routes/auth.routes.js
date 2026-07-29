const exprees=require("express");
const {registerController, loginController, logoutController,getMeController}=require("../controller/auth.controller.js")
const authUser =require("../middleware/auth.middleware.js")
const authRouter=exprees.Router()


/**
 * @route POST /api/auth/register
 * @description take username,email,password from req.body
 * @access Public
 */

authRouter.post("/register",registerController)
/**
 * @route POST /api/auth/login
 * @description take email,password from req.body
 * @access Public
 */

authRouter.post("/login",loginController)

/**
 * @route GET /api/auth/logout
 * @description take token from user , blacklist the token and remove from cookies
 * @access Public
 */
authRouter.get("/logout", logoutController)

/**
 * @route GET /api/auth/getMe
 * @description authorize the user
 * @access Private
 */


authRouter.get("/getMe",authUser,getMeController)
module.exports=authRouter
