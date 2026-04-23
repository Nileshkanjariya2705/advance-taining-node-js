import { IExpense } from "../models/expense.model";
export declare const addExpense: (expense: IExpense) => Promise<boolean>;
export declare const getAllExpense: () => Promise<IExpense[]>;
export declare const getExpenseByCategory: (value: string) => Promise<IExpense[]>;
export declare const getExpenseById: (expenseId: number) => Promise<IExpense>;
export declare const deleteExpenseById: (expenseId: number) => Promise<boolean[]>;
export declare const updateExpense: (expense: IExpense, expenseId: number) => Promise<boolean[]>;
//# sourceMappingURL=user.repository.d.ts.map