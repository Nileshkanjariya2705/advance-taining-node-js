"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.viewEditDoctorForm = exports.viewDoctors = exports.viewDoctorForm = void 0;
const viewDoctorForm = (req, res) => {
    res.render("doctorForm");
};
exports.viewDoctorForm = viewDoctorForm;
const viewDoctors = (req, res) => {
    res.render("doctors");
};
exports.viewDoctors = viewDoctors;
const viewEditDoctorForm = (req, res) => {
    res.render("editDoctorForm");
};
exports.viewEditDoctorForm = viewEditDoctorForm;
//# sourceMappingURL=view.controller.js.map