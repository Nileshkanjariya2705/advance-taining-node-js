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
exports.logOutTime = exports.setOffline = exports.setOnline = exports.resertFailAttempt = exports.unlockUser = exports.lockUser = exports.addFailAttempt = exports.setRefreshTokne = exports.setPassword = exports.getToken = exports.setResetToken = exports.getAllActivity = exports.addActivity = exports.exist = exports.getAllUser = exports.getUser = exports.deleteUser = exports.editUser = exports.saveUser = void 0;
const userRepository = __importStar(require("../repositories/user.repository"));
const saveUser = (user) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.save(user);
});
exports.saveUser = saveUser;
const editUser = (user, userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.update(user, userId);
});
exports.editUser = editUser;
const deleteUser = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.remove(userId);
});
exports.deleteUser = deleteUser;
const getUser = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.get(userId);
});
exports.getUser = getUser;
const getAllUser = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.getAll();
});
exports.getAllUser = getAllUser;
const exist = (userEmail) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.isEmailExist(userEmail);
});
exports.exist = exist;
const addActivity = (userId, date) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.addActivity(userId, date);
});
exports.addActivity = addActivity;
const getAllActivity = () => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.getAllActivity();
});
exports.getAllActivity = getAllActivity;
const setResetToken = (userId, token) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.setResetToken(userId, token);
});
exports.setResetToken = setResetToken;
const getToken = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.getToken(userId);
});
exports.getToken = getToken;
const setPassword = (userId, password) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.updatePassword(userId, password);
});
exports.setPassword = setPassword;
const setRefreshTokne = (token, userEmail) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.setRefreshToken(token, userEmail);
});
exports.setRefreshTokne = setRefreshTokne;
const addFailAttempt = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.addFailAttempt(userId);
});
exports.addFailAttempt = addFailAttempt;
const lockUser = (userId, date) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.lockUser(userId, date);
});
exports.lockUser = lockUser;
const unlockUser = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.unlockUser(userId);
});
exports.unlockUser = unlockUser;
const resertFailAttempt = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.resertFailAttempt(userId);
});
exports.resertFailAttempt = resertFailAttempt;
const setOnline = (usreId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.onlineUser(usreId);
});
exports.setOnline = setOnline;
const setOffline = (usreId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.offlineUser(usreId);
});
exports.setOffline = setOffline;
const logOutTime = (time, userId) => __awaiter(void 0, void 0, void 0, function* () {
    return yield userRepository.logoutTime(time, userId);
});
exports.logOutTime = logOutTime;
//# sourceMappingURL=user.service.js.map