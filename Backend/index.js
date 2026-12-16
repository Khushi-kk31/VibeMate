import dns from "node:dns/promises";
dns.setServers(["1.1.1.1", "8.8.8.8"]); // Forces Cloudflare & Google DNS servers
// force Node.js to bypass local network's DNS server and look up the database
//  address via public, stable servers like Cloudflare or Google

import dotenv from "dotenv";
dotenv.config() //Through this we can access variables in .env

import express from "express";
import connectDB from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import cookieParser from 'cookie-parser'
import passport from "passport";
import cors from "cors";
import "./config/passport.js";
import {googleAuthCallback} from "./controllers/auth.controllers.js"
import userRouter from "./routes/user.routes.js";
import messageRouter from "./routes/message.routes.js";
import { app, server } from "./socket/socket.js";

import path from 'path';
import { fileURLToPath } from 'url';


const port = process.env.PORT || 5000; //This is how we access env variables

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use( '/public', express.static(path.join(__dirname, 'public'))); 
app.use(cookieParser());

app.use(passport.initialize());
app.use(cors({ //connecting to frontend
    origin: "http://localhost:5173",
    credentials: true
}))
app.use("/api/auth", authRouter) //authRouter se jo bhi route bnayege 
//uske aage /api/auth aa jayega 
app.use("/api/user", userRouter);
app.use("/api/message", messageRouter)

// app.get("/", (req, res) =>{
//     res.send("hello");
// })

server.listen(port, () => {
    connectDB();
    console.log("Server started ..");
});