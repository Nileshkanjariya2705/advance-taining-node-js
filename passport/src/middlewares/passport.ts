import { Strategy as jwtStrategy } from 'passport-jwt';
import passport, { use } from 'passport';
import { Strategy as LocalStrategy } from 'passport-local';
import e, { Request } from 'express';
import { verifyToken } from '../utils/jwt';
import * as userService from '../sevices/user.service'
import { IUser } from '../models/user.model';
import { comparePasswod } from '../utils/bcrypt';
import  {Strategy as googleStrategy} from 'passport-google-oauth20'

const secret:string=process.env.TOKEN_SECRET as string;

const jwtToken=(req:any)=>{
    let token=null;
    if(req &&req.cookies){
         token = req.cookies['jwtToken'];
    }
    return token;
}


const options:any = {
  jwtFromRequest: jwtToken, 
  secretOrKey: secret // Should be stored in .env
};


passport.use(new jwtStrategy(options,async(payload:any,done:any)=>{
    console.log("---------token verification using passoword-----------");
    
    try {
        console.log(payload);
        
        if(payload){
            const user:IUser[]=await userService.findMail(payload.userEmail);
        if(user.length>0){
            return done (null,user[0])
        }else{
            return done(null,false)
        }
        }else{
            return done(null,false)
        }
        
    } catch (error) {
        console.log("error during check passport verification",error);
        return done(null,false);
    }
}))

passport.use(new LocalStrategy({usernameField:'userEmail',passwordField:'userPassword'},async(username,password,done:any)=>{
    console.log("local strategy chekck---------------");
    
        try {
            console.log(username);
            console.log(password);
            
         const user:IUser[]=await userService.findMail(username);
         if(user.length>0){
             const isMatch = await comparePasswod(password,user[0]?.userPassword||'');
            if (!isMatch) {
                return done(null, false, { message: 'Incorrect password.' });
            }else{
                return done(null,user[0]);
            }
         }else{
           return done(null,false)
         }
            
        } catch (error) {
            console.log("error during chek loacl strategy",error);
            return done(null,false);
            
        }
}))



passport.use(new googleStrategy({
    clientID:process.env.GOOGLE_CLIENT_ID||'',
    clientSecret:process.env.GOOGLE_CLIENT_SECRET||'',
    callbackURL:"/auth/google/callback",
    scope:['profile','Email']
}, async function(accessToken,refereshToken,profile:any,done){
    console.log("google strategy is call........");
    console.log(profile);
    
    try {
        const email:string= profile?.emails[0]?.value
    const name:string=profile?.displayName;

    const user:IUser={
        userEmail:email,
        userPassword:'',
        userName:name,
        userRole:'USER'
    }

    await userService.addUser(user)


    return done(null,user);
    } catch (error) {
        console.log("google auth error",error);
        return done(null,false)
        
    }
    

    
}))



export default passport;
