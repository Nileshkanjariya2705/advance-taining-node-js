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
exports.ckeckRole = exports.authenticate = void 0;
const jwt_1 = require("../utiles/jwt");
const userService = __importStar(require("../services/user.service"));
const remember_1 = require("../utiles/remember");
// import { JwtPayload } from "jsonwebtoken";
// declare global {
//   namespace Express {
//     export interface Request {
//       user?: string | JwtPayload;
//     }
//   }
// }
const authenticate = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    try {
        console.log("------authenticate check");
        const accessToken = req.cookies.accessToken;
        const rememberMe = (0, remember_1.getRememberMe)();
        const decode = (0, jwt_1.verifyJWT)(accessToken);
        if (decode == undefined && rememberMe) {
            console.log("remember me ------------------", rememberMe);
            const refreshTokenData = (0, jwt_1.decodeToken)(accessToken);
            if (refreshTokenData == undefined) {
                res.status(404).json("user not found");
                return;
            }
            const databaseUser = yield userService.exist(refreshTokenData.data.userEmail);
            if (databaseUser.length > 0) {
                console.log("ok");
                console.log("new session start");
                const { accessToken, refereshToken } = (0, jwt_1.getJWT)({ userEmail: ((_a = databaseUser[0]) === null || _a === void 0 ? void 0 : _a.userEmail) || '', userPassword: ((_b = databaseUser[0]) === null || _b === void 0 ? void 0 : _b.userPassword) || '' });
                console.log("--------new access token------------------", accessToken);
                res.cookie("accessToken", accessToken, {
                    httpOnly: true,
                    secure: true,
                    maxAge: 1000 * 60
                });
                next();
            }
        }
        else {
            const user = yield userService.exist(decode.data.userEmail);
            if (user.length > 0) {
                next();
            }
            else {
                res.status(404).json("invalid token..");
            }
        }
    }
    catch (error) {
        console.log(error);
        res.status(401).json("un authenticate...");
    }
});
exports.authenticate = authenticate;
const ckeckRole = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    console.log("-------------------check role------------------------");
    try {
        const accessToken = req.cookies.accessToken;
        const decode = (0, jwt_1.verifyJWT)(accessToken);
        if (decode == undefined) {
            res.status(404).json("unauthorized");
            return;
        }
        const user = yield userService.exist(decode.data.userEmail);
        if (user.length > 0) {
            if (((_a = user[0]) === null || _a === void 0 ? void 0 : _a.userRole) === 'ADMIN') {
                next();
            }
            else {
                res.status(401).json("access denite");
            }
        }
        else {
            res.status(404).json("invalid userName or password");
        }
    }
    catch (error) {
        console.log("error durin check role");
        res.status(500).json("access denit");
    }
});
exports.ckeckRole = ckeckRole;
//# sourceMappingURL=auth.middleware.js.map