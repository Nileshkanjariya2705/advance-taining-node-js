import { Request, Response } from 'express'
import * as userService from '../sevices/user.service'
import { IUser } from '../models/user.model';


export const getAllUser=async(req:Request,res:Response)=>{
    console.log("-------------geting all user--------------");
    
    try {
     const user:IUser[]=await userService.getAllUser();
     if(user){
        res.status(200).json(user)
     }else{
        res.status(404).json("user not found");
     }
    } catch (error) {
        console.log("error:",error);
        res.status(500).json("can not find user")
        
    }
}
