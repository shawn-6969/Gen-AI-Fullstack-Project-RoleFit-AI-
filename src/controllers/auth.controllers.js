import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cookieParser from "cookie-parser";


/**
 * @name registerUser
 * @description Register a new user,expects a username ,email and password in the request body
 * @access public
 * @param {*} req 
 * @param {*} res 
 */

async function registerUser(req, res) {
  const { username, email, password } = req.body;
if(!username || !email || !password){
    return res.status(400).json({ message: "Please provide username, email and password" });
}
const existingUser = await User.findOne({$or: [{username}, {email}]});
if(existingUser){
    return res.status(400).json({ message: "Username or email already exists" });
}

const hashedPassword = await bcrypt.hash(password, 10);

const newUser = new User({ 
  email,
  username,
  password: hashedPassword,});
  



export { registerUser };