import { Request, Response } from 'express'
import * as userService from '../sevices/user.service'
import { ILogin, IUser } from '../models/user.model';
import { comparePasswod } from '../utils/bcrypt';
import { generateToken } from '../utils/jwt';


export const login=async(req:Request,res:Response)=>{
    console.log("--------------login check-------------------");
    try {
        const userNameAndPassword:ILogin=req.body;
        const user:IUser[]=await userService.findMail(userNameAndPassword.userEmail);
        if(user.length>0){
            const checkPassword=await comparePasswod(userNameAndPassword.userPassword,user[0]?.userPassword||'');
            
            if(checkPassword){
                const jwtToken=await generateToken(userNameAndPassword);
                res.cookie('jwtToken',jwtToken,{
                    httpOnly:true,
                    secure:true,
                    maxAge:60*60*1000
                })
                res.status(200).json("user is valid")
            }else{
                res.status(404).json("invalid username or passoword")
            }
            
        } else{

            res.status(404).json("user not found");
        }
    } catch (error) {
        console.log(error);
        res.status(500).json("can not find user name or password")
        
    }
}

export const singup=async(req:Request,res:Response)=>{
    res.render("login")
}

export const googleCallback=async(req:Request,res:Response)=>{
    console.log("googel call back");
    
    try {
       const user:any=req.user;
        const payload:ILogin={
            userEmail:user.userEmail,
            userPassword:'null'
        }   
       const accessToken:any=await generateToken(payload)
       console.log("accesstoke-------------------------");
       
        console.log(accessToken);
        
       res.cookie("accessToken",accessToken,{
        httpOnly:true,
        secure:true,
        maxAge:100*69*60
       })
        res.status(200).json(req.user);
        
    } catch (error) {
        console.log("error");
        
    }
}