"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateDoctor = exports.getDoctorById = exports.deleteDoctorById = exports.addDoctor = exports.getAllDoctors = void 0;
const userService = __importStar(require("../services/user.service"));
const getAllDoctors = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("-------------------get all doctor oparation start----------------------");
    try {
        const doctorData = yield userService.fetchDoctor();
        res.status(200).json(doctorData);
    }
    catch (error) {
        console.log("erorr during geting user data");
    }
});
exports.getAllDoctors = getAllDoctors;
const addDoctor = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("--------------------doctor insert opration strart---------------------");
    try {
        const fileInfo = req.file;
        const doctorData = req.body;
        console.log("doctor data:", doctorData);
        console.log("doctor profile PIC:", fileInfo);
        const resultSet = yield userService.addDoctor(doctorData, fileInfo.path);
        res.status(200).json({ msg: "doctor inserted success fully" });
    }
    catch (error) {
        console.log("error during adding doctor to database", error);
    }
});
exports.addDoctor = addDoctor;
const deleteDoctorById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("---------------doctor deleting oparation start--------------------");
    try {
        const doctorId = req.params.doctorId;
        const id = parseInt(doctorId);
        if (isNaN(id)) {
            res.status(404).json({ msg: "id is invalid" });
        }
        const resultSet = yield userService.deleteDoctorById(id);
        res.status(200).json({ msg: "doctor deleted success fully" });
    }
    catch (error) {
        console.log("error during deleting user", error);
    }
});
exports.deleteDoctorById = deleteDoctorById;
const getDoctorById = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("----------------get doctor  by  id opration start---------------");
    try {
        const id = req.params.doctorId;
        const doctorId = parseInt(id);
        if (isNaN(doctorId)) {
            res.status(404).json({ msg: "doctorId is invalid" });
        }
        const doctor = yield userService.getDoctorById(doctorId);
        res.status(200).json(doctor[0]);
    }
    catch (error) {
        console.log("error during deletind doctor", error);
    }
});
exports.getDoctorById = getDoctorById;
const updateDoctor = (req, res) => __awaiter(void 0, void 0, void 0, function* () {
    console.log("----------------update doctor opration start---------------");
    try {
        const doctor = req.body;
        const id = req.params.doctorId;
        const doctorId = parseInt(id);
        console.log(doctor);
        yield userService.updateDoctor(doctor, doctorId);
        res.status(200).json({ msg: "doctor updated successfully..."
        });
    }
    catch (error) {
        console.log("error during updating doctor", error);
    }
});
exports.updateDoctor = updateDoctor;
//# sourceMappingURL=user.controller.js.map