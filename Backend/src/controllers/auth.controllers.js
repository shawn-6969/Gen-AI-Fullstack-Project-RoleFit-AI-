import User from "../models/user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import Blacklist from "../models/blacklist.model.js";



/**
 * @name registerUser
 * @description Register a new user,expects a username ,email and password in the request body
 * @access public
 * @param {*} req 
 * @param {*} res 
 */

async function registerUser(req, res) {
  const { username, email, password } = req.body;
  if (!username || !email || !password) {
    return res.status(400).json({ message: "Please provide username, email and password" });
  }

  const existingUser = await User.findOne({ $or: [{ username }, { email }] });
  if (existingUser) {
    return res.status(400).json({ message: "Username or email already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    email,
    username,
    password: hashedPassword
  });
  await newUser.save();

  const token = jwt.sign(
    { id: newUser._id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );
  res.cookie("token", token, { httpOnly: true });
  return res.status(201).json({
    message: "User registered successfully",
    newUser: {
      id: newUser._id,
      username: newUser.username,
      email: newUser.email,
    }
    
  });

}

/**
 * @name loginUser
 * @description Login a user, expects email and password in the request body
 * @access public
 * @param {*} req 
 * @param {*} res 
 */
async function loginUser(req, res) {
  const {email, password} = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: "Please provide email and password" });
  }
  const user=await User.findOne({email});
  if (!user) {
    return res.status(400).json({ message: "Invalid email or password" });
  }
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return res.status(400).json({ message: "Invalid  password" });
  }

  const token = jwt.sign(
    { id: user._id },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRE }
  );
  res.cookie("token", token, { httpOnly: true });

  return res.status(200).json({
    message: "User logged in successfully",
    user:{
      id: user._id,
      username: user.username,
      email: user.email,
    }
  });
}
/**
 * Logs out the current user by clearing the authentication token.
 * @param {*} req 
 * @param {*} res 
 * @returns 
 */
async function logoutUser(req, res) {
  const { token } = req.cookies;

  if (token) {
    await Blacklist.create({ token });
  }

  res.clearCookie("token");
  return res.status(200).json({ message: "User logged out successfully" });
}

/**
 * @name getMeController
 * @description Get the currently logged in user's information
 * @param {*} req
 * @param {*} res
 * @returns {Object} The user object without the password
 */
async function getMeController(req, res) {
  const userId = req.user.id;
  const user = await User.findById(userId).select("-password");
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  return res.status(200).json({ user });
}

export { registerUser, loginUser, logoutUser, getMeController };