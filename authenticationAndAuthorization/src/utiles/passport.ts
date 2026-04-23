import {Strategy as JwtStrategy} from "passport-jwt";
import passport from "passport";
import  Request from "express";
import * as userService from '../services/user.service'
import { ILogin, IUser } from "../models/user.model";
import {Strategy as GoogleStrategy} from 'passport-google-oauth20'
const secret=process.env.SECRET;

const cookieExtractor = (req: any) => {
    let token = null;
    if (req && req.cookies) {
        token = req.cookies['jwtToken'];
    }
    return token;
};

const options:any = {
  jwtFromRequest: cookieExtractor,
  secretOrKey: secret // Should be stored in .env
};


passport.use(new JwtStrategy(options, async (payload, done) => {
    console.log("--- Passport Strategy Triggered ---");
    try {
        const user:IUser[]=await userService.exist(payload.data.userEmail);
      
        
        if (user.length>0) {
            return done(null, user[0]); // Success: moves to the next middleware/route
        } else {
            return done(null, false); // Fails: sends 401 Unauthorized
        }
    } catch (error) {
      console.log("error during passprt satrtrgy");
      
        return done(error, false); // Error: passes error to Express
    }
}));







passport.use(new GoogleStrategy({
    clientID:process.env.GOOGLE_CLIENT_ID ||'',
    clientSecret:process.env.GOOGLE_CLIENT_SECRET||'',
    callbackURL:"http://localhost:8080/auth/google/callback",
    scope:['profile','Email']
},     async(accessToken,setRefreshToken,profile:any,done)=>{
    console.log("------------google auth start--------------");
    
    try {
         console.log(profile);
    const email=profile.emails[0]?.value;
    const name=profile.displayName;
    
    const user:IUser[]=await userService.exist(email);
    
    if(user.length>0){
        return done(null,user[0]);
    }

    const newUser:IUser={
        userName:name,
        userEmail:email,
        userRole:"USER",
        userPassword:'null'
    }

    await userService.saveUser(newUser);



    return done(null,newUser);
        
    } catch (error) {
        console.log("auth during google auth",error);
        done(null,false);
    }
   
    
}))

export default passport;