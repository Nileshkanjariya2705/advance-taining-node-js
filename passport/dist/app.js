"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_router_1 = __importDefault(require("./routes/user.router"));
const auth_router_1 = __importDefault(require("./routes/auth.router"));
const passport_1 = __importDefault(require("./middlewares/passport"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const app = (0, express_1.default)();
app.use((0, cookie_parser_1.default)());
app.use(passport_1.default.initialize());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.set("view engine", 'ejs');
app.set("views", "/home/nilesh-kanjariya/Downloads/advance training/passport/src/views");
app.use("/user", passport_1.default.authenticate('jwt', { session: false }), user_router_1.default);
app.use("/auth", auth_router_1.default);
exports.default = app;
//# sourceMappingURL=app.js.map