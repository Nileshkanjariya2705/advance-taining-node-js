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
const passport_local_1 = require("passport-local");
const userService = __importStar(require("../sevices/user.service"));
const bcrypt_1 = require("../utils/bcrypt");
const passport_google_oauth20_1 = require("passport-google-oauth20");
const secret = process.env.TOKEN_SECRET;
const jwtToken = (req) => {
    let token = null;
    if (req && req.cookies) {
        token = req.cookies['jwtToken'];
    }
    return token;
};
const options = {
    jwtFromRequest: jwtToken,
    secretOrKey: secret // Should be stored in .env
};
passport_1.default.use(new passport_jwt_1.Strategy(options, (payload, done) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("---------token verification using passoword-----------");
    try {
        console.log(payload);
        if (payload) {
            const user = yield userService.findMail(payload.userEmail);
            if (user.length > 0) {
                return done(null, user[0]);
            }
            else {
                return done(null, false);
            }
        }
        else {
            return done(null, false);
        }
    }
    catch (error) {
        console.log("error during check passport verification", error);
        return done(null, false);
    }
})));
passport_1.default.use(new passport_local_1.Strategy({ usernameField: 'userEmail', passwordField: 'userPassword' }, (username, password, done) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    console.log("local strategy chekck---------------");
    try {
        console.log(username);
        console.log(password);
        const user = yield userService.findMail(username);
        if (user.length > 0) {
            const isMatch = yield (0, bcrypt_1.comparePasswod)(password, ((_a = user[0]) === null || _a === void 0 ? void 0 : _a.userPassword) || '');
            if (!isMatch) {
                return done(null, false, { message: 'Incorrect password.' });
            }
            else {
                return done(null, user[0]);
            }
        }
        else {
            return done(null, false);
        }
    }
    catch (error) {
        console.log("error during chek loacl strategy", error);
        return done(null, false);
    }
})));
passport_1.default.use(new passport_google_oauth20_1.Strategy({
    clientID: process.env.GOOGLE_CLIENT_ID || '',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    callbackURL: "/auth/google/callback",
    scope: ['profile', 'Email']
}, function (accessToken, refereshToken, profile, done) {
    return __awaiter(this, void 0, void 0, function* () {
        var _a;
        console.log("google strategy is call........");
        console.log(profile);
        try {
            const email = (_a = profile === null || profile === void 0 ? void 0 : profile.emails[0]) === null || _a === void 0 ? void 0 : _a.value;
            const name = profile === null || profile === void 0 ? void 0 : profile.displayName;
            const user = {
                userEmail: email,
                userPassword: '',
                userName: name,
                userRole: 'USER'
            };
            yield userService.addUser(user);
            return done(null, user);
        }
        catch (error) {
            console.log("google auth error", error);
            return done(null, false);
        }
    });
}));
exports.default = passport_1.default;
//# sourceMappingURL=passport.js.map