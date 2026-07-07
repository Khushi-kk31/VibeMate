import mongoose, { mongo } from "mongoose";

const userSchema = new mongoose.Schema({
    name: String,
    username: {
        type: String,
        required:  [true, "Username is required"],
        unique: true,
        minlength: [3, "Username must be atleast 3 characters"],
    },
    email: {
        type: String,
        required: true,
        unique: true,
        match: [/\S+@\S+\.\S+/, "Please use a valid email address"]
    },
    password:{
        type: String,
        required: function(){
            return !this.googleId;
        },
        minlength: [6, "Password must be at least 6 characters"]
    },
    image:{
        type: String,
        default: ""
    },
    googleId: {
        type: String,
        default: null,
        unique: true,
        sparse: true, //allow multiple users to have null without throwing error
    },
    isOnline: {
        type: Boolean,
        default: false,
    },
    lastSeen : {
        type: Date,
        default: Date.now(),
    },
    friends: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        }
    ],
    blockedUser: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
        }
    ]

},
{timestamps: true})


const User = mongoose.model("User", userSchema);

export default User;