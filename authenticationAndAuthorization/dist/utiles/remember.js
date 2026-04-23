"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getRememberMe = exports.setRememberMe = void 0;
let rememberMe = false;
const setRememberMe = function () {
    rememberMe = true;
};
exports.setRememberMe = setRememberMe;
const getRememberMe = function () {
    return rememberMe;
};
exports.getRememberMe = getRememberMe;
//# sourceMappingURL=remember.js.map