import dns from "node:dns/promises";
dns.setServers(["1.1.1.1", "8.8.8.8"]); // Forces Cloudflare & Google DNS servers
// force Node.js to bypass local network's DNS server and look up the database
//  address via public, stable servers like Cloudflare or Google

import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRouter from "./routes/auth.routes.js";

dotenv.config() //Through this we can access variables in .env
const port = process.env.PORT || 5000; //This is how we access env variables

const app = express();

app.use("/api/auth", authRouter) //authRouter se jo bhi route bnayege 
//uske aage /api/auth aa jayega 

app.get("/", (req, res) =>{
    res.send("hello");
})

app.listen(port, () => {
    connectDB();
    console.log("Server started ..");
});