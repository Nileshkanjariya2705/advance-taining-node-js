"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getExpenseById = exports.updateExpense = exports.deleteExpenseById = exports.getAllExpens = exports.addExpense = void 0;
const userService = __importStar(require("../services/user.service"));
const addExpense = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const data = req.body;
    console.log("---------------insert opration start---------------");
    try {
        console.log(data);
        yield userService.addExpense(data);
        res.status(200).json({ msg: "expense add successfully..." });
    }
    catch (error) {
        console.log("error during add Expense...", error);
    }
});
exports.addExpense = addExpense;
const getAllExpens = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("------------geting expense opration start-------------------------");
    const value = req.query.value;
    try {
        if (value) {
            const expense = yield userService.getExpenseByCategory(value);
            res.status(200).json(expense);
        }
        else {
            const expense = yield userService.getAllExpense();
            res.status(200).json(expense);
        }
    }
    catch (error) {
        console.log("error during geting all expense", error);
    }
});
exports.getAllExpens = getAllExpens;
const deleteExpenseById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("--------------------delete expesne oparation start-----------------------");
    try {
        const id = req.params.expenseId;
        const expesneId = parseInt(id);
        yield userService.deleteExpenseById(expesneId);
        res.status(200).json({
            msg: "expesne deleted success fully..."
        });
    }
    catch (error) {
        console.log('error during delete expense', error);
    }
});
exports.deleteExpenseById = deleteExpenseById;
const updateExpense = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("-----------update expense opration start-----------------");
    try {
        const expense = req.body;
        const id = req.params.expenseId;
        const expesneId = parseInt(id);
        yield userService.updateExpense(expense, expesneId);
        res.status(200).json({
            msg: "expense updated success fully..."
        });
    }
    catch (error) {
        console.log("error during update expense", error);
    }
});
exports.updateExpense = updateExpense;
const getExpenseById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("-----------get one expense opration start-----------------");
    try {
        const id = req.params.expenseId;
        const expesneId = parseInt(id);
        const expense = yield userService.getExpenseById(expesneId);
        res.status(200).json({
            expense: expense
        });
    }
    catch (error) {
        console.log("error during update expense", error);
    }
});
exports.getExpenseById = getExpenseById;
//# sourceMappingURL=user.controller.js.map