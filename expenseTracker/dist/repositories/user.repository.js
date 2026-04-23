"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateExpense = exports.deleteExpenseById = exports.getExpenseById = exports.getExpenseByCategory = exports.getAllExpense = exports.addExpense = void 0;
const db_1 = __importDefault(require("../config/db"));
const addExpense = (expense) => __awaiter(void 0, void 0, void 0, function* () {
    const [QueryResult] = yield (yield db_1.default).query(`
         insert into expense (expenseAmount,expenseTitle,expenseCategory,expensePaymentMethod,expenseDate,expenseDescription)
         values(?,?,?,?,?,?)
        `, [
        expense.amount,
        expense.title,
        expense.category,
        expense.paymentMethod,
        expense.date,
        expense.description,
    ]);
    return QueryResult;
});
exports.addExpense = addExpense;
const getAllExpense = () => __awaiter(void 0, void 0, void 0, function* () {
    const [expenses] = yield (yield db_1.default).query(`
            select * from expense
        `);
    return expenses;
});
exports.getAllExpense = getAllExpense;
const getExpenseByCategory = (value) => __awaiter(void 0, void 0, void 0, function* () {
    const [expenses] = yield (yield db_1.default).query(`
            select * from expense where expenseCategory like ?
        `, [value]);
    return expenses;
});
exports.getExpenseByCategory = getExpenseByCategory;
const getExpenseById = (expenseId) => __awaiter(void 0, void 0, void 0, function* () {
    const [expenses] = yield (yield db_1.default).query(`
            select * from expense where expenseId=?
        `, [expenseId]);
    return expenses;
});
exports.getExpenseById = getExpenseById;
const deleteExpenseById = (expenseId) => __awaiter(void 0, void 0, void 0, function* () {
    const [resultSet] = yield (yield db_1.default).query(`delete from expense where expenseId=?`, [expenseId]);
    return resultSet;
});
exports.deleteExpenseById = deleteExpenseById;
const updateExpense = (expense, expenseId) => __awaiter(void 0, void 0, void 0, function* () {
    const [resultSet] = yield (yield db_1.default).query(`
        update expense
        set expenseAmount=?,
        expenseTitle=?,
        expenseCategory=?,
        expensePaymentMethod=?,
        expenseDate=?,
        expenseDescription=?
        where expenseId=?
         `, [
        expense.amount,
        expense.title,
        expense.category,
        expense.paymentMethod,
        expense.date,
        expense.description,
        expenseId
    ]);
    return resultSet;
});
exports.updateExpense = updateExpense;
//# sourceMappingURL=user.repository.js.map