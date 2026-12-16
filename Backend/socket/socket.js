import http from "http"
import express from "express"
import { Server } from "socket.io"

const frontendUrl = import.meta.env.FRONTEND_URL || "https://vibe-mate-eight.vercel.app";

const app = express()

const server = http.createServer(app)

const io = new Server(server,{
    cors:{
        origin: frontendUrl,
        credentials: true,
    }
})

export const userSocketMap = {}

export const getReceiverSocketId = (receiver) => {
    return userSocketMap[receiver]
}

//socket.IO connection handler
io.on("connection", (socket) => { //connection is the event used for multiplexing 
    //if a new user(socket) connects socket.io will initialize a socket id
    
    const userId = socket.handshake.query.userId
    if(userId){
        userSocketMap[userId] = socket.id //key value pair coming from app.jsx
    }
    
    io.emit("getOnlineUsers", Object.keys(userSocketMap))

    socket.on("disconnect", () => {
        delete userSocketMap[userId]
        io.emit("getOnlineUsers", Object.keys(userSocketMap))
    })
})

export {app, server, io}
