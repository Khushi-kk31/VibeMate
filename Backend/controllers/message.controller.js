import uploadOnCloudinary from "../config/cloudinary.js"
import Conversation from "../models/conversation.model.js"
import Message from "../models/message.model.js"
import { getReceiverSocketId, io } from "../socket/socket.js"

export const sendMessage = async (req, res) => {
    try {
        let sender = req.userId
        let {receiver} = req.params
        let {message} = req.body
        let image;

        if(req.file){
            image = await uploadOnCloudinary(req.file.path);
        }

        let conversation = await Conversation.findOne({
            participants: {$all:[sender, receiver]}
        })

        let createdMessage = await Message.create({
            sender, receiver, message, image
        })

        if(!conversation){
            conversation = await Conversation.create({
                participants:[sender, receiver],
                messages:[createdMessage._id]
            })
        }
        else{
            conversation.messages.push(createdMessage._id);
            await conversation.save();
        }

        const recieverSocketId = getReceiverSocketId(receiver);

        if(recieverSocketId){
            io.to(recieverSocketId).emit("newMessage", createdMessage);
        }

        return res.status(201).json(createdMessage);
    } catch (error) {
        return res.status(500).json({message: `send message error: ${error}`})
    }
}

export const getMessages = async (req, res) => {
    try {
        let sender = req.userId
        let {receiver} = req.params

        if(!sender || !receiver){
            return res.status(400).json({message: "Sender or Receiver not found"});
        }
        
        let conversation = await Conversation.findOne({
            participants: {$all:[sender, receiver]}
        }).populate("messages")

        if(!conversation){
            return res.status(200).json([])
        }

        return res.status(200).json(conversation?.messages)

    } catch (error) {
        console.error("backend error", error)
        return res.status(500).json({message: `get message error: ${error}`})   
    }
}