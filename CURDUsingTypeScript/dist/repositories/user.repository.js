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
exports.updateDoctor = exports.getDoctorById = exports.deleteDoctorById = exports.addDoctor = exports.getAllDoctor = void 0;
const db_1 = __importDefault(require("../config/db"));
const getAllDoctor = () => __awaiter(void 0, void 0, void 0, function* () {
    return (yield db_1.default).query("select * from doctor");
});
exports.getAllDoctor = getAllDoctor;
const addDoctor = (doctor, profilePic) => __awaiter(void 0, void 0, void 0, function* () {
    return (yield db_1.default).query(`
                insert into doctor (doctorName,doctorProfilePic,doctorEmail,doctorPhoneNumber,doctorPassword,doctorGender,doctorSpecialization,doctorBirthDate,doctorExperince)
                values(?,?,?,?,?,?,?,?,?)
                `, [
        doctor.doctorName,
        profilePic,
        doctor.doctorEmail,
        doctor.doctorPhoneNumber,
        doctor.doctorPassword,
        doctor.doctorGender,
        doctor.specialization,
        doctor.doctorDOB,
        doctor.doctorExperience
    ]);
});
exports.addDoctor = addDoctor;
const deleteDoctorById = (doctorId) => __awaiter(void 0, void 0, void 0, function* () {
    return (yield db_1.default).query('delete from doctor where doctorId=?', [doctorId]);
});
exports.deleteDoctorById = deleteDoctorById;
const getDoctorById = (doctorId) => __awaiter(void 0, void 0, void 0, function* () {
    return (yield db_1.default).query(`select * from doctor where doctorId=?`, [doctorId]);
});
exports.getDoctorById = getDoctorById;
const updateDoctor = (doctor, doctorId) => __awaiter(void 0, void 0, void 0, function* () {
    return (yield db_1.default).query(`
                update doctor
                set doctorName=?,
                doctorEmail=?,
                doctorPhoneNumber=?,
                doctorPassword=?,
                doctorGender=?,
                doctorSpecialization=?,
                doctorBirthDate=?,
                doctorExperince=?
                where doctorId=?
                `, [
        doctor.doctorName,
        doctor.doctorEmail,
        doctor.doctorPhoneNumber,
        doctor.doctorPassword,
        doctor.doctorGender,
        doctor.specialization,
        doctor.doctorDOB,
        doctor.doctorExperience,
        doctorId
    ]);
});
exports.updateDoctor = updateDoctor;
//# sourceMappingURL=user.repository.js.map