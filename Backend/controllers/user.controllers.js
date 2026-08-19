import express from "express"
import User from "../models/user.model.js";
import uploadOnCloudinary from "../config/cloudinary.js";

export const getCurrentUser = async (req, res) => {
    try {
        let userId = req.userId
        let currentUser = await User.findById(userId).select("-password");
        if(!currentUser){
            return res.status(400).json({message: "user not found"});
        }
        return res.status(200).json(currentUser);
    } catch (error) {
        console.log(error)
        return res.status(500).json({message: `Current user Error: ${error}`})
    }
}

export const editProfile = async (req, res) => {
    try {
        let {name, location, bio} = req.body;

        const currentUser = await User.findById(req.userId);
        if(!currentUser){
            return res.status(404).json({message: "User not found to update profile"})
        }

        let imageUrl = currentUser.image;

        if(req.file){
            let uploadedUrl = await uploadOnCloudinary(req.file.path) //from cloudinary an url
            //  will come and we will save that url in db

            if(uploadedUrl){
                imageUrl = uploadedUrl;
            }
        }
        let updatedUser = await User.findByIdAndUpdate(
            req.userId, 
            {name, image: imageUrl, location, bio, isProfileSet: true},
            {new: true, runValidators: true} //returns fresh updated user object
        
        )

        if(!updatedUser){
            return res.status(400).json({message: "user not found for profile update"})
        }

        return res.status(200).json(updatedUser);
    } catch (error) {
        return res.status(500).json({message: `Error in editProfile controller ${error}`})
    }
}

export const getOtherUsers = async (req, res) => {
    try {
        let users = await User.find({
            _id : {$ne: req.userId}
        }).select("-password")
        return res.status(200).json(users)
    }
    catch(error) {
        return res.status(500).json({message: `get other user error`})
    }
}