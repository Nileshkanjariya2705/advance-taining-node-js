"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const view_routes_1 = __importDefault(require("./routers/view.routes"));
const user_router_1 = __importDefault(require("./routers/user.router"));
const auth_routes_1 = __importDefault(require("./routers/auth.routes"));
const auth_middleware_1 = require("./middlewares/auth.middleware");
const auth_middleware_2 = require("./middlewares/auth.middleware");
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const express_session_1 = __importDefault(require("express-session"));
const passport_1 = __importDefault(require("./utiles/passport"));
const admin_controller_1 = __importDefault(require("./controllers/admin.controller"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.use((0, express_session_1.default)({
    secret: 'nilesh', // Use a strong random string
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Set to true if using HTTPS
}));
app.set("view engine", "ejs");
app.set("views", "/home/nilesh-kanjariya/Downloads/advance training/authenticationAndAuthorization/src/views");
app.use(passport_1.default.initialize());
app.use((0, cookie_parser_1.default)());
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// app.use(session())
app.use('/', view_routes_1.default);
app.use('/user', auth_middleware_1.authenticate, user_router_1.default);
app.use("/auth", auth_routes_1.default);
app.use("/admin", auth_middleware_1.authenticate, auth_middleware_2.ckeckRole, admin_controller_1.default);
exports.default = app;
//# sourceMappingURL=app.js.map