"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.viewEditExpense = exports.viewPage = exports.viewHomePage = void 0;
const viewHomePage = (req, res) => {
    res.render("home");
};
exports.viewHomePage = viewHomePage;
const viewPage = (req, res) => {
    res.render("view");
};
exports.viewPage = viewPage;
const viewEditExpense = (req, res) => {
    res.render("editExpense");
};
exports.viewEditExpense = viewEditExpense;
//# sourceMappingURL=view.controller.js.map