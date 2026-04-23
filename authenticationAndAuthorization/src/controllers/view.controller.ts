import { Request, Response } from "express";
import { remove } from '../repositories/user.repository';
import * as userService from '../services/user.service'
import { ILogin, IUser } from "../models/user.model";
import { decodeToken, verifyJWT } from "../utiles/jwt";

export const viewLogin=(req:Request,res:Response)=>{
    res.render("login")
}

export const viewRegister=(req:Request,res:Response)=>{
    res.render("register")
}


export const viewHome=(req:Request,res:Response)=>{
    res.render("home")
}

export const logout=async(req:Request,res:Response)=>{
    
    const token=req.cookies.accessToken;
    if(!token){
        return;
    }
    const payload:any=decodeToken(token);
    if(!payload){
        res.redirect("/login");
    }
    
    
    const user:IUser[]=await userService.exist(payload.data.userEmail);
    console.log(user);
    await userService.setOffline(user[0]?.userId as any);
    await userService.logOutTime(new Date(),user[0]?.userId as number)
    res.clearCookie('jwtToken', {
    path: '/',
    httpOnly: true, // If you set it as httpOnly, you must clear it with this flag
    secure: true,   // If you are using HTTPS
    sameSite: 'strict'
});
    res.redirect("/login")
}

export const activity=(req:Request,res:Response)=>{
    res.render("activity")
}

export const verifyPage=(req:Request,res:Response)=>{
    res.render("verifyPage")
}

export const resetPage=(req:Request,res:Response)=>{
    res.render("reset")
}


export const adminLogin=(req:Request,res:Response)=>{
    res.render("admin");
}


export const task=(req:Request,res:Response)=>{
    res.render("tasks");
}