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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const userController = __importStar(require("../controllers/user.controller"));
const passport_1 = __importDefault(require("../utiles/passport"));
const jwt_1 = require("../utiles/jwt");
const userServie = __importStar(require("../services/user.service"));
const authRoute = (0, express_1.Router)();
authRoute.use(passport_1.default.initialize());
authRoute.get("/checkEmail", userController.isEmailExist);
authRoute.post("/ckeckLogin", userController.login);
authRoute.post("/addUser", userController.addUser);
authRoute.post("/resetPassword", userController.resetPasswordToken);
authRoute.get("/verifyToken", userController.checkToken);
authRoute.post('/setPassword', userController.setPassword);
authRoute.get("/captcha", userController.generateCaptcha);
authRoute.get("/google", passport_1.default.authenticate('google'));
authRoute.get("/google/callback", passport_1.default.authenticate('google', { session: false }), (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = req.user;
        const payload = {
            userEmail: user === null || user === void 0 ? void 0 : user.userEmail,
            userPassword: '',
        };
        const { accessToken, refereshToken } = (0, jwt_1.getJWT)(payload);
        res.cookie('accessToken', accessToken, {
            httpOnly: true,
            secure: true,
            maxAge: 60 * 60 * 1000
        });
        yield userServie.addActivity(user === null || user === void 0 ? void 0 : user.userId, new Date());
        res.redirect('http://localhost:8080/task');
    }
    catch (error) {
        console.log("errror during google callback", error);
        res.redirect('http://localhost:8080/login');
    }
}));
exports.default = authRoute;
//# sourceMappingURL=auth.routes.js.map