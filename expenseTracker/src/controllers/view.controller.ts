import { Request, Response } from "express";

export const viewHomePage=(req:Request,res:Response)=>{
    res.render("home")
}

export const viewPage=(req:Request,res:Response)=>{
    res.render("view")
}

export const viewEditExpense=(req:Request,res:Response)=>{
    res.render("editExpense");
}