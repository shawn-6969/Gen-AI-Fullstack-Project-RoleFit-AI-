import express from "express";
import { registerUser } from "../controllers/auth.controllers.js";
const authrouter = express.Router();

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */
authrouter.post("/register",registerUser);

export default authrouter;