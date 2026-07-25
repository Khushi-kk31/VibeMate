import express from 'express'
import passport from 'passport'
import {signUp, logIn , logout, googleAuthCallback} from '../controllers/auth.controllers.js'

const authRouter = express.Router()

authRouter.post("/signup", signUp)
authRouter.post("/login", logIn)
authRouter.get("/logout", logout)



//triggers google login popup page

authRouter.get("/google/signup", passport.authenticate("google", { 
    scope: ["profile", "email"],
    prompt: 'select_account'
}));

authRouter.get("/google/login", passport.authenticate("google", { 
    scope: ["profile", "email"],  
}));

authRouter.get(
    "/google/callback",
    passport.authenticate("google", {
        session: false, 
        failureRedirect: "http://localhost:5173/login" 
    }),
    googleAuthCallback 
);

export default authRouter