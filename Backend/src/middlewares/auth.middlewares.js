import jwt from "jsonwebtoken";
import Blacklist from "../models/blacklist.model.js";

async function authUser(req, res, next) {
  const authorization = req.headers.authorization;
  const bearerToken = authorization?.startsWith("Bearer ")
    ? authorization.slice(7).trim()
    : undefined;
  const token = bearerToken || req.cookies?.token;

  if (!token) {
    return res.status(401).json({ message: "Token not provided." });
  }

  const blacklistedToken = await Blacklist.findOne({ token });
  if (blacklistedToken) {
    return res.status(401).json({ message: "Token is invalid." });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    req.authToken = token;
    return next();
  } catch {
    return res.status(401).json({ message: "Invalid token." });
  }
}

export default authUser;