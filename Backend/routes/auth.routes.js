import express from 'express'
import passport from 'passport'
import {signUp, logIn , logout, googleAuthCallback} from '../controllers/auth.controllers.js'

const authRouter = express.Router()

authRouter.post("/signup", signUp)
authRouter.post("/login", logIn)
authRouter.get("/logout", logout)


//triggers google login popup page
authRouter.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

authRouter.get(
    "/google/callback", //path
    passport.authenticate("google", {session: false, failureRedirect: "/login"}),//request handler
    googleAuthCallback //controller
);

export default authRouter