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
exports.saveUser = exports.findMail = exports.getAllUser = void 0;
const db_1 = __importDefault(require("../config/db"));
const getAllUser = () => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query('select * from user');
    return result;
});
exports.getAllUser = getAllUser;
const findMail = (email) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query('select * from user where userEmail=?', [email]);
    return result;
});
exports.findMail = findMail;
const saveUser = (user) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query('insert into user (userEmail,userName) values(?,?)', [user.userEmail, user.userName]);
});
exports.saveUser = saveUser;
//# sourceMappingURL=user.repository.js.map