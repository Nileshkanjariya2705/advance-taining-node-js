import { NextFunction, Request, Response } from "express";
import { decodeToken, getJWT, verifyJWT } from "../utiles/jwt";
import { JwtPayload } from "jsonwebtoken";
import * as userService from '../services/user.service'
import { IUser } from "../models/user.model";
import { getRememberMe } from "../utiles/remember";

// import { JwtPayload } from "jsonwebtoken";

// declare global {
//   namespace Express {
//     export interface Request {
//       user?: string | JwtPayload;
//     }
//   }
// }

export const authenticate=async(req:Request,res:Response,next:NextFunction)=>{
    try {
        console.log("------authenticate check");
        
           const accessToken= req.cookies.accessToken; 

           const rememberMe=getRememberMe();
        
         const decode:any= verifyJWT(accessToken);
         
         if(decode==undefined && rememberMe){
            console.log("remember me ------------------",rememberMe);
            
          const refreshTokenData:any=  decodeToken(accessToken);
          if(refreshTokenData==undefined){
            res.status(404).json("user not found");
            return
          }

         const databaseUser:IUser[]=await userService.exist(refreshTokenData.data.userEmail);
         if(databaseUser.length>0){
            console.log("ok");
            console.log("new session start");
            
            const {accessToken,refereshToken}=getJWT({userEmail:databaseUser[0]?.userEmail||'',userPassword:databaseUser[0]?.userPassword||''})
            console.log("--------new access token------------------",accessToken);
            
            res.cookie("accessToken",accessToken,{
                httpOnly:true,
                secure:true,
                maxAge:1000*60
            })
            next()
         } 
         
        }else{
            const user:IUser[]=await userService.exist(decode.data.userEmail);
        
        if (user.length>0) {
            next()
        }else{
            res.status(404).json("invalid token..")
        }
        }
         
        
        
       
        
    } catch (error) {
        console.log(error);
        
        res.status(401).json("un authenticate...")        
    }
}




export const ckeckRole=async(req:Request,res:Response,next:NextFunction)=>{
    console.log("-------------------check role------------------------");
    
    try {
         const accessToken= req.cookies.accessToken; 
         
         const decode:any=verifyJWT(accessToken);

         if(decode==undefined){
            res.status(404).json("unauthorized")
            return;
         }

         const user:IUser[]=await userService.exist(decode.data.userEmail);
         if(user.length>0){
              if(user[0]?.userRole==='ADMIN'){
                next();
              } else{
                res.status(401).json("access denite")
              } 
         }else{
            res.status(404).json("invalid userName or password")
         }

    } catch (error) {
        console.log("error durin check role");
        res.status(500).json("access denit")
    }
}