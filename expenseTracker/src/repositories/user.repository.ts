import { QueryResult } from "mysql2"
import connection from "../config/db"
import { IExpense } from "../models/expense.model"

export const addExpense=async(expense:IExpense):Promise<boolean>=>{
    const [QueryResult]:any=await (await connection).query(`
         insert into expense (expenseAmount,expenseTitle,expenseCategory,expensePaymentMethod,expenseDate,expenseDescription)
         values(?,?,?,?,?,?)
        `,[
            expense.amount,
            expense.title,
            expense.category,
            expense.paymentMethod,
            expense.date,
            expense.description,     
        ])

        return QueryResult;
}

export const getAllExpense=async():Promise<IExpense[]>=>{
    const [expenses]:any= await(await connection).query(`
            select * from expense
        `)    
        return expenses;
}



export const getExpenseByCategory=async(value:string):Promise<IExpense[]>=>{
    const [expenses]:any= await(await connection).query(`
            select * from expense where expenseCategory like ?
        `,[value])    
        return expenses;
}

export const getExpenseById=async(expenseId:number):Promise<IExpense>=>{
    const [expenses]:any= await(await connection).query(`
            select * from expense where expenseId=?
        `,[expenseId])    
        return expenses;
}

export const deleteExpenseById=async(expenseId:number):Promise<boolean[]>=>{
    const [resultSet]:any=await (await connection).query(`delete from expense where expenseId=?`,[expenseId])
    return resultSet;
}

export const updateExpense=async (expense:IExpense,expenseId:number):Promise<boolean[]>=>{
    const [resultSet]:any= await (await connection).query(`
        update expense
        set expenseAmount=?,
        expenseTitle=?,
        expenseCategory=?,
        expensePaymentMethod=?,
        expenseDate=?,
        expenseDescription=?
        where expenseId=?
         `,[
            expense.amount,
            expense.title,
            expense.category,
            expense.paymentMethod,
            expense.date,
            expense.description,  
            expenseId
         ])
    return resultSet;
}