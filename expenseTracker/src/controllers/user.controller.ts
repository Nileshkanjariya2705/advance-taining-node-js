import { Request, Response } from "express";
import { IExpense } from "../models/expense.model";
import * as userService from '../services/user.service'

export const addExpense=async(req:Request,res:Response)=>{
    const data=req.body;
    console.log("---------------insert opration start---------------");
    try {
        console.log(data);
        
        await userService.addExpense(data)

        res.status(200).json({msg:"expense add successfully..."})
    } catch (error) {
        console.log("error during add Expense...",error);
        
    }
}

export const getAllExpens=async(req:Request,res:Response)=>{
    console.log("------------geting expense opration start-------------------------");
    const value:any=req.query.value
    try {
   
        if(value){
           const  expense:IExpense[]=await userService.getExpenseByCategory(value);
             res.status(200).json(expense);

        }else{

            const expense:IExpense[]=await userService.getAllExpense();
             res.status(200).json(expense);
        }
    } catch (error) {
        console.log("error during geting all expense",error);
        
    }
}

export const deleteExpenseById=async(req:Request,res:Response)=>{
    console.log("--------------------delete expesne oparation start-----------------------");
    try {
        const id:string=req.params.expenseId as string;
        const expesneId:number=parseInt(id);
        await userService.deleteExpenseById(expesneId);
        res.status(200).json({
            msg:"expesne deleted success fully..."
        })
    } catch (error) {
        console.log('error during delete expense',error);
        
    }
}

export const updateExpense = async (req:Request,res:Response)=>{
   console.log("-----------update expense opration start-----------------");
   try {
        const expense:IExpense=req.body;
         const id:string=req.params.expenseId as string;
        const expesneId:number=parseInt(id);
        await userService.updateExpense(expense,expesneId);
        res.status(200).json({
            msg:"expense updated success fully..."
        })
   } catch (error) {
    console.log("error during update expense",error);
    
   }
   
}

export const getExpenseById = async (req:Request,res:Response)=>{
   console.log("-----------get one expense opration start-----------------");
   try {
         const id:string=req.params.expenseId as string;
        const expesneId:number=parseInt(id);
        const expense= await userService.getExpenseById(expesneId)
        res.status(200).json({
           expense:expense
        })
   } catch (error) {
    console.log("error during update expense",error);
    
   }
   
}