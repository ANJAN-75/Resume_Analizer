const UserModel = require("../models/user.model.js");
const BlacklistModel = require("../models/blacklist.model.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookie = require("cookie-parser");

/**
 * @Name registerController
 * @description it expect username ,email and passsword and check already exist or not then create user
 */

async function registerController(req, res) {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    res.status(400).json({
      message: "plese provide username email and password",
    });
  }
  const isUserAlreadyExist = await UserModel.findOne({
    $or: [{ username }, { email }],
  });

  if (isUserAlreadyExist) {
    res.status(409).json({
      message: "user already exist",
    });
  }

  const hashPass = await bcrypt.hash(password, 10);

  const user = await UserModel.create({
    username: username,
    email: email,
    password: hashPass,
  });

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" },
  );
  res.cookie("token", token);

  res.status(201).json({
    message: "user Created sucessfully",
    user,
  });
}

/**
 * @Name loginController
 * @description it expects email and password for  check it user exist or not if yes then it login the user
 */
async function loginController(req, res) {
  const { email, password } = req.body;

  if (!email || !password) {
    res.status(400).json({
      message: "pls provide email and password correctly",
    });
  }

  const user = await UserModel.findOne({ email }).select("+password");

  if (!user) {
    res.status(404).json({
      message: "user not found",
    });
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);

  if (!isPasswordValid) {
    res.status(401).json({
      message: "incorrect password or email",
      sucess: false,
    });
  }

  const token = jwt.sign(
    { id: user._id, username: user.username },
    process.env.JWT_SECRET,
    { expiresIn: "3d" },
  );
  res.cookie("token", token);

  res.status(200).json({
    message: "user login sucessfully",
    user,
  });
}

/**
 * @Name logoutController
 * @description it take token from user and blacklist it then clear from cookies
 */
async function logoutController(req, res) {
  const token = req.cookies.token;
  const blacklistToken = await BlacklistModel.create({
    token: token,
  });
  res.clearCookie("token");

  res.status(200).json({
    message: "logout sucessfully",
  });
}

/**
 * @Name getMeController
 * @description its take token and authorized user
 */

async function getMeController(req, res) {
  const user = await UserModel.findById(req.user.id);
  return res.status(200).json({
    message:"user details fetched sucessfully",
    user
  })
}
module.exports = { registerController, loginController, logoutController,getMeController };
