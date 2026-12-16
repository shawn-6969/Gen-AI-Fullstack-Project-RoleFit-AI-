import express from "express";
import { registerUser,loginUser,logoutUser,getMeController } from "../controllers/auth.controllers.js";
const authrouter = express.Router();
import authenticateUser from "../middlewares/auth.middlewares.js";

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

/**
 * @route POST /api/auth/logout
 * @desc Logout a user and blacklist the token
 * @access Public
 */
authrouter.post("/logout", logoutUser);

/**
 * @route GET /api/auth/get-me
 * @desc Get the currently logged in user's information
 * @access Private
 */
authrouter.get("/get-me", authenticateUser, getMeController);

export default authrouter;