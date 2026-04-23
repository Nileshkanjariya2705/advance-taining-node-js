import { IExpense } from "../models/expense.model";
import * as userRepository from '../repositories/user.repository'

export const addExpense=async(expense:IExpense):Promise<boolean>=>{
    return await userRepository.addExpense(expense);
}

export const getAllExpense=async():Promise<IExpense[]>=>{
    return await userRepository.getAllExpense();
}

export const getExpenseByCategory=async(value:string):Promise<IExpense[]>=>{
    return await userRepository.getExpenseByCategory(value);
}



export const deleteExpenseById=async(expenseId:number):Promise<boolean[]>=>{
    return await userRepository.deleteExpenseById(expenseId);
}

export const getExpenseById=async(expenseId:number):Promise<IExpense>=>{
    return await userRepository.getExpenseById(expenseId);
}

export  const updateExpense=async(expense:IExpense,expenseId:number):Promise<boolean[]>=>{
    return await userRepository.updateExpense(expense,expenseId);
}

