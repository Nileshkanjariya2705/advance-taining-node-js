"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const dotenv_1 = __importDefault(require("dotenv"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
const views_routes_1 = __importDefault(require("./routes/views.routes"));
const path_1 = __importDefault(require("path"));
dotenv_1.default.config();
// const __filename=fileURLToPath(import.meta.url)
// __dirname=path.dirname(__filename);
const app = (0, express_1.default)();
app.set("view engine", "ejs");
app.set("views", "/home/nilesh-kanjariya/Downloads/advance training/CURDUsingTypeScript/src/views");
app.use("/uploads", express_1.default.static("uploads"));
app.use("/uploads", express_1.default.static(path_1.default.join(__dirname, "../uploads")));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
app.use("/doctor", user_routes_1.default);
app.use("/view", views_routes_1.default);
exports.default = app;
//# sourceMappingURL=app.js.map