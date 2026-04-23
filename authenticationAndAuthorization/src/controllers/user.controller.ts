import { raw, Request, Response } from 'express'
import * as userService from '../services/user.service'
import { IActivity, ILogin, IUser } from '../models/user.model';
import  bcript  from 'bcrypt';
import { compare, encode } from '../middlewares/passwordEncode.middleware';
import { getJWT } from '../utiles/jwt';
import { randomUUID } from 'node:crypto';
import { UrlObject } from 'node:url';

import 'express-session';

declare module 'express-session' {
  interface SessionData {
    captchaText: string; // यहाँ अपनी कस्टम प्रॉपर्टी को डिफाइन करें
  }
}

import  svgCaptcha from 'svg-captcha';
import { setRememberMe } from '../utiles/remember';

export const addUser=async(req:Request,res:Response)=>{
    console.log("--------------------insert user oparation start-------------");
    try {
        const user:IUser=req.body;
        const dbUser:IUser[]=await userService.exist(user.userEmail)
         if(dbUser.length>0){
            res.status(404).json("this user is allready exist...")
        }
        const passwordHash:any=encode(user.userPassword);
        user.userPassword=await passwordHash;
        user.userRole="USER"    
        console.log(user);
        await userService.saveUser(user);
        res.status(200).json({
            "msg":"data inserted success fully..."
        })
    } catch (error) {
        console.log(error);
        
        res.status(404).json({
            msg:'some thing went wrong',
            error:error
        })
    }
    
}

export const updateUser=async(req:Request,res:Response)=>{
    console.log("--------------------update user oparation start-------------");
     try {
        const user:IUser=req.body;
        const userId:string=req.params.userId as string;
        await userService.editUser(user,parseInt(userId))

        res.status(200).json({
            msg:"data updated success fully..."
        })
    } catch (error) {
        res.status(404).json({
            msg:'some thing went wrong',
            error:error
        })
    }
}

export const deleteUser=async(req:Request,res:Response)=>{
    console.log("--------------------delete user oparation start-------------");
     try {
        const userId:string=req.params.userId as string;
        await userService.deleteUser(parseInt(userId));
        res.status(200).json({
            msg:"data delted success fullly..."
        })
    } catch (error) {
        res.status(404).json({
            msg:'some thing went wrong',
            error:error
        })
    }
}

export const getUserById=async(req:Request,res:Response)=>{
    console.log("--------------------get one user oparation start-------------");
     try {
        const userId:string=req.params.userId as string;
        const user:IUser=await userService.getUser(parseInt(userId))
        res.status(200).json(user);
    } catch (error) {
        res.status(404).json({
            msg:'some thing went wrong',
            error:error
        })
    }
}
export const getAllUser=async(req:Request,res:Response)=>{
    
    console.log("--------------------get ALL user oparation start-------------");
     try {
        const users=await userService.getAllUser();
        
        res.status(200).json(users)
    } catch (error) {
          res.status(404).json({
            msg:'some thing went wrong',
            error:error
        })
        
    }
}

export const isEmailExist=async(req:Request,res:Response)=>{
    console.log("------------------------email check on database---------------------");
    try {
        const userEmail:string =req.query.userEmail as string;
        
        const user:IUser[]=await userService.exist(userEmail.trim());
        
        if(user.length>0){
            res.status(200).json(user);
            return true;
        }
        res.status(404).json(false)
    } catch (error) {
           res.status(404).json({
            msg:'some thing went wrong',
            error:error
        })
    }
    
}


export const login=async(req:Request,res:Response)=>{
    console.log("------------login start---------------");
    try {
        const login:ILogin=req.body;
     
        if(login.rememberMe){
            setRememberMe();
        }
            

         if(req.session.captchaText!=login.userCaptcha){
            console.log(true,"----------------------");
            
            res.status(404).json("captch is invalid");
            return;
         }       

        const user:IUser[]=await userService.exist(login.userEmail);
        if(user[0]?.userRole!=login.userRole){
            res.status(404).json("no user found for this role")
            return;
        } 


        if(user[0]?.failAttempt as number>3){
            console.log("fail attempt limit reach");
            
            await userService.lockUser(user[0]?.userId as number,new Date());
        }

        if(!user[0]?.isEnable){
            console.log("account is lock");
            const lockTime=new Date(user[0]?.lockTime as any).getTime();
            const currentTime= new Date().getTime();
            const offset= 30*1000;

            if(currentTime - (lockTime+offset) > 0){
                await userService.unlockUser(user[0]?.userId as any);
                await userService.resertFailAttempt(user[0]?.userId as any)
                res.status(404).json("account is unlock now try to login")
                return;
            }
            res.status(404).json('account is lock')
            return
        }
        
        if(user.length>0){
             const check=await compare(login.userPassword,user[0]?.userPassword as string)
             if(!check){
                
                await userService.addFailAttempt(user[0]?.userId as number);
                console.log("add fail attempt");
                
                res.status(404).json("invalid user name or password")
                return;
             }
            
            const {accessToken,refereshToken}:any= getJWT(login);
             res.cookie("accessToken",accessToken,{
                httpOnly:true,
                secure:false,
                maxAge:60*1000*60
             })
             await userService.setRefreshTokne(refereshToken,user[0]?.userEmail||'');
             await userService.setOnline(user[0].userId as number);
             await userService.addActivity(user[0].userId as number,new Date())
             console.log("login success fully");
             
             res.status(200).json("login success fully")
        }else{
            res.status(404).json(false)

        }
       
        
    } catch (error) {
        console.log(error);
        
         res.status(404).json({
            msg:'some thing went wrong',
            error:error
        })
        
    }
    
}



export const getAllActivity=async(req:Request,res:Response)=>{
    console.log("---------------geting all user activity------------------");
    try {
       const activity:IActivity[]=await userService.getAllActivity();
       console.log(activity);
       
       res.status(200).json(activity);
    } catch (error) {
        console.log("error for getting user activity",error);
        
        res.status(404).json(error)
    }
}


// export const addActivity=async(req:Request,res:Response,userId:number)=>{
//     console.log("---------------geting all user activity------------------");
//     try {
//        await userService.addActivity(userId,new Date());
//        return true;
//     } catch (error) {
//         res.status(404).json(error)
//     }
// }


export const resetPasswordToken=async(req:Request,res:Response)=>{
    console.log("---------------reset password------------------");
    try {
       const user:IUser=req.body;
       console.log(user);
       const token=randomUUID();
       
       await userService.setResetToken(user.userId as number,token);

       res.status(200).json({token:token,userId:user.userId})
       
    } catch (error) {
        res.status(404).json(error)
    }
}


export const checkToken=async(req:Request,res:Response)=>{
    console.log("-----------verify token------------");
    try {
        const token:any=req.query.token;
        const userId:any=req.query.userId;
        console.log(userId);
        
        const databaseToken:any=await userService.getToken(userId);
        console.log("database token",databaseToken[0].resetToken);
        console.log("userToken token",token);
        
        if(token===databaseToken[0].resetToken){
            res.status(200).json("token  valid")
        }
        res.status(404).json("invalid token");
    } catch (error) {
        console.log("erro");
        res.status(404).json("token can not get from  database")
        
    }
    
}

export const setPassword=async(req:Request,res:Response)=>{
    console.log("--set new database password----------");
    try {
        const body=req.body;
        console.log(body);
        const passwordHash:any=await encode(body.resetPassword);
        await userService.setPassword(body.userId,passwordHash);
        res.status(200).json("password updated success fully")
    } catch (error) {
        res.status(404).json("error during set new passweord")
    }
}

export const generateCaptcha=(req:Request,res:Response)=>{
        const captcha=svgCaptcha.create({
            size:4,
            noise:2,
            color:true,
            background: '#634545' 
        });
        // Send the SVG to the client
        req.session.captchaText = captcha.text; 
        res.type('svg');
        res.status(200).send(captcha.data);
        }