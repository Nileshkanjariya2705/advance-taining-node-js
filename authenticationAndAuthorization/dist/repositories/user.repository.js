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
exports.logoutTime = exports.offlineUser = exports.onlineUser = exports.resertFailAttempt = exports.unlockUser = exports.lockUser = exports.addFailAttempt = exports.setRefreshToken = exports.updatePassword = exports.getToken = exports.setResetToken = exports.getAllActivity = exports.addActivity = exports.isEmailExist = exports.remove = exports.getAll = exports.get = exports.update = exports.save = void 0;
const db_1 = __importDefault(require("../config/db"));
const save = (user) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query(`
        insert into user (userName,userEmail,userPassword,userRole)
        values(?,?,?,?)
        `, [
        user.userName,
        user.userEmail,
        user.userPassword,
        user.userRole
    ]);
    return result;
});
exports.save = save;
const update = (user, userId) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query(`
            update user
            set userName=?,
            userEmail=?,
            userPassword=?,
            userRole=?
            where userId=?
        `, [
        user.userName,
        user.userEmail,
        user.userPassword,
        user.userRole,
        userId
    ]);
    return result;
});
exports.update = update;
const get = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query(`
            select * from user where userId=?
        `, [userId]);
    return result;
});
exports.get = get;
const getAll = () => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query(`select * from user`);
    return result;
});
exports.getAll = getAll;
const remove = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query('delete from user where userId=?', [userId]);
    return result;
});
exports.remove = remove;
const isEmailExist = (userEmail) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query(`select * from user where userEmail=?`, [userEmail]);
    return result;
});
exports.isEmailExist = isEmailExist;
const addActivity = (userId, date) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query(`
        insert into activity (userId,loginTime) values(?,?)
        `, [userId, date]);
    return result;
});
exports.addActivity = addActivity;
const getAllActivity = () => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query(`
        select * from activity 
        `);
    return result;
});
exports.getAllActivity = getAllActivity;
const setResetToken = (userId, token) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query(`
        update user set resetToken=? where userId=?
        `, [token, userId]);
    return result;
});
exports.setResetToken = setResetToken;
const getToken = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query(`
        select resetToken from user where userId=?
        
        `, [userId]);
    return result;
});
exports.getToken = getToken;
const updatePassword = (userId, password) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query(`
         update user set userPassword=? where userId=?
        `, [password, userId]);
});
exports.updatePassword = updatePassword;
const setRefreshToken = (token, userEmail) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query(`
        update user set refreshToken=? where userEmail=?
        `, [token, userEmail]);
});
exports.setRefreshToken = setRefreshToken;
const addFailAttempt = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query('update user set failAttempt=failAttempt+1 where userId=?', [userId]);
    return result;
});
exports.addFailAttempt = addFailAttempt;
const lockUser = (userId, date) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query('update user set isEnable=false ,lockTime=? where userId=?', [date, userId]);
    return result;
});
exports.lockUser = lockUser;
const unlockUser = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query('update user set isEnable=true ,lockTime=null where userId=?', [userId]);
    return result;
});
exports.unlockUser = unlockUser;
const resertFailAttempt = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query('update user set failAttempt=0 where userId=?', [userId]);
    return result;
});
exports.resertFailAttempt = resertFailAttempt;
const onlineUser = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query(`update user set isOnline=true where userId=?`, [userId]);
    return result;
});
exports.onlineUser = onlineUser;
const offlineUser = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query('update user set isOnline=false where userId=?', [userId]);
    return result;
});
exports.offlineUser = offlineUser;
const logoutTime = (time, userId) => __awaiter(void 0, void 0, void 0, function* () {
    const [result] = yield (yield db_1.default).query('insert into activity  (userId,logOutTime) values (?,?)', [userId, time]);
    return result;
});
exports.logoutTime = logoutTime;
//# sourceMappingURL=user.repository.js.map