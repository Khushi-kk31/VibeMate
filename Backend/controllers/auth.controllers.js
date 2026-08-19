import User from "../models/user.model.js"
import bcrypt from "bcrypt"
import genToken from "../config/token.js"

export const signUp  = async (req, res) => {
    try {
        const {username, email, password} = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({ message: "All fields are required." });
        }

        const UserExists = await User.findOne({username});
        const EmailExists = await User.findOne({email});

        if(UserExists) return res.status(400).json({message: "Username Already Exists!"})
        if(EmailExists) return res.status(400).json({message: "Email Already Registered!"})
        if(password.length < 6) return res.status(400).json({message: "Password must be atleast 6 characters!"})
        
        //Hashing
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            username,
            email,
            password: hashedPassword,
        })

        const token = await genToken(user._id);

        res.cookie("token", token,{
            httpOnly: true,
            maxAge: 7*24*60*60*1000,
            sameSite: "Strict",
            secure: false,
        })
           
        
        return res.status(201).json({  user })

    } catch (error) {
        return res.status(500).json({message: `Error in Creating account: ${error}`})
    }
}

export const logIn  = async (req, res) => {
    try {
        const {userIdentifier, password} = req.body;

        if(!userIdentifier || !password) return res.status(400).json({message: "Provide username and password"})
        
        const user = await User.findOne({
            $or: [
                {email: userIdentifier},
                {username: userIdentifier} //gives user whichever
                //  matches any one of the condition
            ]
        })

        if(!user) return res.status(400).json({message : "Invalid Credential"})
        
        //if user logged in with google
        if (!user.password && user.googleId) {
            return res.status(400).json({ 
                message: "This account uses Google Login. Please sign in with Google." 
            });
        }
        
        const isMatch = await bcrypt.compare(password, user.password,)
        if (!isMatch) return res.status(400).json({message : "Invalid Credential"})
        
        const token = await genToken(user._id);

        res.cookie("token", token,{
            httpOnly: true,
            maxAge: 7*24*60*60*1000,
            sameSite: "Strict",
            secure: false,
        })

        return res.status(200).json(user)

    } catch (error) {
        return res.status(500).json({message: `Login Error: ${error}`})
    }
}

export const logout  = async (req, res) => {
    try {
        res.clearCookie("token")
        return res.status(200).json({message: "Logout Successfully"})

    } catch (error) {
        return res.status(500).json({message: `Logout Error: ${error}`})
    }
}

export const googleAuthCallback = async(req, res) => {
    try {
        const token = await genToken(req.user._id);

        res.cookie("token", token,{
            httpOnly: true,
            maxAge: 7*24*60*60*1000,
            sameSite: "Strict",
            secure: false,
        })

        const timeDifference = Math.abs(req.user.createdAt - req.user.updatedAt);

        const isNewUser = timeDifference < 100;

        if(isNewUser)
            return res.redirect(`${process.env.FRONTEND_URL}/profile`);
        else
            return res.redirect(`${process.env.FRONTEND_URL}`);

    } 
    catch (error) {
        console.error("Google Controller Error:", error);
        return res.status(500).json({ message: "Google Authentication Failed" });
    }
}
