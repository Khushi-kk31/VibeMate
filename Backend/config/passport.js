import passport from "passport";
import {Strategy as GoogleStrategy} from "passport-google-oauth20";
import User from "../models/user.model.js";

import dotenv from "dotenv";
dotenv.config();

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
            callbackURL: process.env.GOOGLE_CALLBACK_URL,
        },
        async (accessToken, refreshToken, profile , done) => {
            try {
                let user = await User.findOne({email: profile.emails[0].value});

                if(user){
                    return done(null, user); //user exists proceed to login
                }

                user = await User.create({
                    username: profile.displayName.replace(/\s+/g, "").toLowerCase() + Math.floor(1000 + Math.random()* 9000),
                    email: profile.emails[0].value,
                    image: profile.photos[0].value,
                    googleId: profile.id,
                    //google handles password itself 
                });

                return done(null, user);
            }
            catch (error) {
                return done(error, null);
            }
        }
    )
    
);

passport.serializeUser((user, done) => {
    done(null, user.id);
});

passport.deserializeUser(async (id, done) => {
    try {
        const user = await User.findById(id);
        done(null, user);
    } catch (error) {
        done(error, null);
    }
});

export default passport;