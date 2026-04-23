"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const view_routes_1 = __importDefault(require("./routes/view.routes"));
const user_routes_1 = __importDefault(require("./routes/user.routes"));
const app = (0, express_1.default)();
app.set("view engine", "ejs");
app.set("views", "/home/nilesh-kanjariya/Downloads/advance training/queryBatchProcessing/src/views");
app.use(express_1.default.urlencoded({ extended: true }));
app.use(express_1.default.json());
app.use("/", view_routes_1.default);
app.use("/user", user_routes_1.default);
exports.default = app;
//# sourceMappingURL=app.js.map