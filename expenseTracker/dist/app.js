"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const view_routes_1 = __importDefault(require("./routers/view.routes"));
const user_routes_1 = __importDefault(require("./routers/user.routes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use(express_1.default.urlencoded({ extended: true }));
app.set("view engine", 'ejs');
app.set("views", "/home/nilesh-kanjariya/Downloads/advance training/expenseTracker/src/views");
app.use("/", view_routes_1.default);
app.use("/user", user_routes_1.default);
exports.default = app;
//# sourceMappingURL=app.js.map