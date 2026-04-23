import { Request, Response } from "express";

export const viewHomePage=(req:Request,res:Response)=>{
    res.render("home")
}