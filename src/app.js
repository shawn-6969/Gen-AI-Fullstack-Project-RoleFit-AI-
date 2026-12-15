import express from "express";
import authrouter from "./routes/auth.routes.js";
const app = express();

app.use(express.json());

//routes 
app.use("/api/auth", authrouter);



export default app;