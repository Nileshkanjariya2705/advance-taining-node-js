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
const passport_jwt_1 = require("passport-jwt");
const passport_1 = __importDefault(require("passport"));
const userService = __importStar(require("../services/user.service"));
const passport_google_oauth20_1 = require("passport-google-oauth20");
const secret = process.env.SECRET;
const cookieExtractor = (req) => {
    let token = null;
    if (req && req.cookies) {
        token = req.cookies['jwtToken'];
    }
    return token;
};
const options = {
    jwtFromRequest: cookieExtractor,
    secretOrKey: secret // Should be stored in .env
};
passport_1.default.use(new passport_jwt_1.Strategy(options, (payload, done) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("--- Passport Strategy Triggered ---");
    try {
        const user = yield userService.exist(payload.data.userEmail);
        if (user.length > 0) {
            return done(null, user[0]); // Success: moves to the next middleware/route
        }
        else {
            return done(null, false); // Fails: sends 401 Unauthorized
        }
    }
    catch (error) {
        console.log("error during passprt satrtrgy");
        return done(error, false); // Error: passes error to Express
    }
})));
passport_1.default.use(new passport_google_oauth20_1.Strategy({
    clientID: process.env.GOOGLE_CLIENT_ID || '',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    callbackURL: "http://localhost:8080/auth/google/callback",
    scope: ['profile', 'Email']
}, (accessToken, setRefreshToken, profile, done) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    console.log("------------google auth start--------------");
    try {
        console.log(profile);
        const email = (_a = profile.emails[0]) === null || _a === void 0 ? void 0 : _a.value;
        const name = profile.displayName;
        const user = yield userService.exist(email);
        if (user.length > 0) {
            return done(null, user[0]);
        }
        const newUser = {
            userName: name,
            userEmail: email,
            userRole: "USER",
            userPassword: 'null'
        };
        yield userService.saveUser(newUser);
        return done(null, newUser);
    }
    catch (error) {
        console.log("auth during google auth", error);
        done(null, false);
    }
})));
exports.default = passport_1.default;
//# sourceMappingURL=passport.js.map