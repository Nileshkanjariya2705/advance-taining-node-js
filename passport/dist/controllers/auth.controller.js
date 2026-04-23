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
exports.googleCallback = exports.singup = exports.login = void 0;
const userService = __importStar(require("../sevices/user.service"));
const bcrypt_1 = require("../utils/bcrypt");
const jwt_1 = require("../utils/jwt");
const login = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    console.log("--------------login check-------------------");
    try {
        const userNameAndPassword = req.body;
        const user = yield userService.findMail(userNameAndPassword.userEmail);
        if (user.length > 0) {
            const checkPassword = yield (0, bcrypt_1.comparePasswod)(userNameAndPassword.userPassword, ((_a = user[0]) === null || _a === void 0 ? void 0 : _a.userPassword) || '');
            if (checkPassword) {
                const jwtToken = yield (0, jwt_1.generateToken)(userNameAndPassword);
                res.cookie('jwtToken', jwtToken, {
                    httpOnly: true,
                    secure: true,
                    maxAge: 60 * 60 * 1000
                });
                res.status(200).json("user is valid");
            }
            else {
                res.status(404).json("invalid username or passoword");
            }
        }
        else {
            res.status(404).json("user not found");
        }
    }
    catch (error) {
        console.log(error);
        res.status(500).json("can not find user name or password");
    }
});
exports.login = login;
const singup = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    res.render("login");
});
exports.singup = singup;
const googleCallback = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("googel call back");
    try {
        const user = req.user;
        const payload = {
            userEmail: user.userEmail,
            userPassword: 'null'
        };
        const accessToken = yield (0, jwt_1.generateToken)(payload);
        console.log("accesstoke-------------------------");
        console.log(accessToken);
        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: true,
            maxAge: 100 * 69 * 60
        });
        res.status(200).json(req.user);
    }
    catch (error) {
        console.log("error");
    }
});
exports.googleCallback = googleCallback;
//# sourceMappingURL=auth.controller.js.map