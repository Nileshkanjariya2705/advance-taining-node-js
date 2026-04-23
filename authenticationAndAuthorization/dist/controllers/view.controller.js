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
exports.task = exports.adminLogin = exports.resetPage = exports.verifyPage = exports.activity = exports.logout = exports.viewHome = exports.viewRegister = exports.viewLogin = void 0;
const userService = __importStar(require("../services/user.service"));
const jwt_1 = require("../utiles/jwt");
const viewLogin = (req, res) => {
    res.render("login");
};
exports.viewLogin = viewLogin;
const viewRegister = (req, res) => {
    res.render("register");
};
exports.viewRegister = viewRegister;
const viewHome = (req, res) => {
    res.render("home");
};
exports.viewHome = viewHome;
const logout = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const token = req.cookies.accessToken;
    if (!token) {
        return;
    }
    const payload = (0, jwt_1.decodeToken)(token);
    if (!payload) {
        res.redirect("/login");
    }
    const user = yield userService.exist(payload.data.userEmail);
    console.log(user);
    yield userService.setOffline((_a = user[0]) === null || _a === void 0 ? void 0 : _a.userId);
    yield userService.logOutTime(new Date(), (_b = user[0]) === null || _b === void 0 ? void 0 : _b.userId);
    res.clearCookie('jwtToken', {
        path: '/',
        httpOnly: true, // If you set it as httpOnly, you must clear it with this flag
        secure: true, // If you are using HTTPS
        sameSite: 'strict'
    });
    res.redirect("/login");
});
exports.logout = logout;
const activity = (req, res) => {
    res.render("activity");
};
exports.activity = activity;
const verifyPage = (req, res) => {
    res.render("verifyPage");
};
exports.verifyPage = verifyPage;
const resetPage = (req, res) => {
    res.render("reset");
};
exports.resetPage = resetPage;
const adminLogin = (req, res) => {
    res.render("admin");
};
exports.adminLogin = adminLogin;
const task = (req, res) => {
    res.render("tasks");
};
exports.task = task;
//# sourceMappingURL=view.controller.js.map