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
exports.generateCaptcha = exports.setPassword = exports.checkToken = exports.resetPasswordToken = exports.getAllActivity = exports.login = exports.isEmailExist = exports.getAllUser = exports.getUserById = exports.deleteUser = exports.updateUser = exports.addUser = void 0;
const userService = __importStar(require("../services/user.service"));
const passwordEncode_middleware_1 = require("../middlewares/passwordEncode.middleware");
const jwt_1 = require("../utiles/jwt");
const node_crypto_1 = require("node:crypto");
require("express-session");
const svg_captcha_1 = __importDefault(require("svg-captcha"));
const remember_1 = require("../utiles/remember");
const addUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("--------------------insert user oparation start-------------");
    try {
        const user = req.body;
        const dbUser = yield userService.exist(user.userEmail);
        if (dbUser.length > 0) {
            res.status(404).json("this user is allready exist...");
        }
        const passwordHash = (0, passwordEncode_middleware_1.encode)(user.userPassword);
        user.userPassword = yield passwordHash;
        user.userRole = "USER";
        console.log(user);
        yield userService.saveUser(user);
        res.status(200).json({
            "msg": "data inserted success fully..."
        });
    }
    catch (error) {
        console.log(error);
        res.status(404).json({
            msg: 'some thing went wrong',
            error: error
        });
    }
});
exports.addUser = addUser;
const updateUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("--------------------update user oparation start-------------");
    try {
        const user = req.body;
        const userId = req.params.userId;
        yield userService.editUser(user, parseInt(userId));
        res.status(200).json({
            msg: "data updated success fully..."
        });
    }
    catch (error) {
        res.status(404).json({
            msg: 'some thing went wrong',
            error: error
        });
    }
});
exports.updateUser = updateUser;
const deleteUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("--------------------delete user oparation start-------------");
    try {
        const userId = req.params.userId;
        yield userService.deleteUser(parseInt(userId));
        res.status(200).json({
            msg: "data delted success fullly..."
        });
    }
    catch (error) {
        res.status(404).json({
            msg: 'some thing went wrong',
            error: error
        });
    }
});
exports.deleteUser = deleteUser;
const getUserById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("--------------------get one user oparation start-------------");
    try {
        const userId = req.params.userId;
        const user = yield userService.getUser(parseInt(userId));
        res.status(200).json(user);
    }
    catch (error) {
        res.status(404).json({
            msg: 'some thing went wrong',
            error: error
        });
    }
});
exports.getUserById = getUserById;
const getAllUser = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("--------------------get ALL user oparation start-------------");
    try {
        const users = yield userService.getAllUser();
        res.status(200).json(users);
    }
    catch (error) {
        res.status(404).json({
            msg: 'some thing went wrong',
            error: error
        });
    }
});
exports.getAllUser = getAllUser;
const isEmailExist = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("------------------------email check on database---------------------");
    try {
        const userEmail = req.query.userEmail;
        const user = yield userService.exist(userEmail.trim());
        if (user.length > 0) {
            res.status(200).json(user);
            return true;
        }
        res.status(404).json(false);
    }
    catch (error) {
        res.status(404).json({
            msg: 'some thing went wrong',
            error: error
        });
    }
});
exports.isEmailExist = isEmailExist;
const login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d, _e, _f, _g, _h, _j, _k;
    console.log("------------login start---------------");
    try {
        const login = req.body;
        if (login.rememberMe) {
            (0, remember_1.setRememberMe)();
        }
        if (req.session.captchaText != login.userCaptcha) {
            console.log(true, "----------------------");
            res.status(404).json("captch is invalid");
            return;
        }
        const user = yield userService.exist(login.userEmail);
        if (((_a = user[0]) === null || _a === void 0 ? void 0 : _a.userRole) != login.userRole) {
            res.status(404).json("no user found for this role");
            return;
        }
        if (((_b = user[0]) === null || _b === void 0 ? void 0 : _b.failAttempt) > 3) {
            console.log("fail attempt limit reach");
            yield userService.lockUser((_c = user[0]) === null || _c === void 0 ? void 0 : _c.userId, new Date());
        }
        if (!((_d = user[0]) === null || _d === void 0 ? void 0 : _d.isEnable)) {
            console.log("account is lock");
            const lockTime = new Date((_e = user[0]) === null || _e === void 0 ? void 0 : _e.lockTime).getTime();
            const currentTime = new Date().getTime();
            const offset = 30 * 1000;
            if (currentTime - (lockTime + offset) > 0) {
                yield userService.unlockUser((_f = user[0]) === null || _f === void 0 ? void 0 : _f.userId);
                yield userService.resertFailAttempt((_g = user[0]) === null || _g === void 0 ? void 0 : _g.userId);
                res.status(404).json("account is unlock now try to login");
                return;
            }
            res.status(404).json('account is lock');
            return;
        }
        if (user.length > 0) {
            const check = yield (0, passwordEncode_middleware_1.compare)(login.userPassword, (_h = user[0]) === null || _h === void 0 ? void 0 : _h.userPassword);
            if (!check) {
                yield userService.addFailAttempt((_j = user[0]) === null || _j === void 0 ? void 0 : _j.userId);
                console.log("add fail attempt");
                res.status(404).json("invalid user name or password");
                return;
            }
            const { accessToken, refereshToken } = (0, jwt_1.getJWT)(login);
            res.cookie("accessToken", accessToken, {
                httpOnly: true,
                secure: false,
                maxAge: 60 * 1000 * 60
            });
            yield userService.setRefreshTokne(refereshToken, ((_k = user[0]) === null || _k === void 0 ? void 0 : _k.userEmail) || '');
            yield userService.setOnline(user[0].userId);
            yield userService.addActivity(user[0].userId, new Date());
            console.log("login success fully");
            res.status(200).json("login success fully");
        }
        else {
            res.status(404).json(false);
        }
    }
    catch (error) {
        console.log(error);
        res.status(404).json({
            msg: 'some thing went wrong',
            error: error
        });
    }
});
exports.login = login;
const getAllActivity = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("---------------geting all user activity------------------");
    try {
        const activity = yield userService.getAllActivity();
        console.log(activity);
        res.status(200).json(activity);
    }
    catch (error) {
        console.log("error for getting user activity", error);
        res.status(404).json(error);
    }
});
exports.getAllActivity = getAllActivity;
// export const addActivity=async(req:Request,res:Response,userId:number)=>{
//     console.log("---------------geting all user activity------------------");
//     try {
//        await userService.addActivity(userId,new Date());
//        return true;
//     } catch (error) {
//         res.status(404).json(error)
//     }
// }
const resetPasswordToken = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("---------------reset password------------------");
    try {
        const user = req.body;
        console.log(user);
        const token = (0, node_crypto_1.randomUUID)();
        yield userService.setResetToken(user.userId, token);
        res.status(200).json({ token: token, userId: user.userId });
    }
    catch (error) {
        res.status(404).json(error);
    }
});
exports.resetPasswordToken = resetPasswordToken;
const checkToken = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("-----------verify token------------");
    try {
        const token = req.query.token;
        const userId = req.query.userId;
        console.log(userId);
        const databaseToken = yield userService.getToken(userId);
        console.log("database token", databaseToken[0].resetToken);
        console.log("userToken token", token);
        if (token === databaseToken[0].resetToken) {
            res.status(200).json("token  valid");
        }
        res.status(404).json("invalid token");
    }
    catch (error) {
        console.log("erro");
        res.status(404).json("token can not get from  database");
    }
});
exports.checkToken = checkToken;
const setPassword = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("--set new database password----------");
    try {
        const body = req.body;
        console.log(body);
        const passwordHash = yield (0, passwordEncode_middleware_1.encode)(body.resetPassword);
        yield userService.setPassword(body.userId, passwordHash);
        res.status(200).json("password updated success fully");
    }
    catch (error) {
        res.status(404).json("error during set new passweord");
    }
});
exports.setPassword = setPassword;
const generateCaptcha = (req, res) => {
    const captcha = svg_captcha_1.default.create({
        size: 4,
        noise: 2,
        color: true,
        background: '#634545'
    });
    // Send the SVG to the client
    req.session.captchaText = captcha.text;
    res.type('svg');
    res.status(200).send(captcha.data);
};
exports.generateCaptcha = generateCaptcha;
//# sourceMappingURL=user.controller.js.map