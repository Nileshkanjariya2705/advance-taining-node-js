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
exports.updateExpense = exports.getExpenseById = exports.deleteExpenseById = exports.getExpenseByCategory = exports.getAllExpense = exports.addExpense = void 0;
const userRepository = __importStar(require("../repositories/user.repository"));
const addExpense = (expense) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.addExpense(expense);
});
exports.addExpense = addExpense;
const getAllExpense = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.getAllExpense();
});
exports.getAllExpense = getAllExpense;
const getExpenseByCategory = (value) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.getExpenseByCategory(value);
});
exports.getExpenseByCategory = getExpenseByCategory;
const deleteExpenseById = (expenseId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.deleteExpenseById(expenseId);
});
exports.deleteExpenseById = deleteExpenseById;
const getExpenseById = (expenseId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.getExpenseById(expenseId);
});
exports.getExpenseById = getExpenseById;
const updateExpense = (expense, expenseId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.updateExpense(expense, expenseId);
});
exports.updateExpense = updateExpense;
//# sourceMappingURL=user.service.js.map