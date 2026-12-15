import express from "express";
import { registerUser,loginUser } from "../controllers/auth.controllers.js";
const authrouter = express.Router();

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */
authrouter.post("/register",registerUser);

/**
 * @route POST /api/auth/login
 * @desc Login a user
 * @access Public
 */

authrouter.post ("/login",loginUser);

export default authrouter;