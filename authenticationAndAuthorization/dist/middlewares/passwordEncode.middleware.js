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
exports.compare = exports.encode = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const round = process.env.ROUND || '12';
const encode = (plainPassword) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        // const solt=await bcript.genSalt(parseInt(round as string))
        const hash = yield bcrypt_1.default.hash(plainPassword, parseInt(round));
        return hash;
    }
    catch (error) {
        console.log("error during encoding passowrd", error);
    }
});
exports.encode = encode;
const compare = (plainPassword, dbPassword) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        return bcrypt_1.default.compare(plainPassword, dbPassword);
    }
    catch (error) {
        console.log("error during matching passowrd", error);
    }
});
exports.compare = compare;
//# sourceMappingURL=passwordEncode.middleware.js.map