import { Router } from "express";
import { Request,Response } from "express";
import upload from "../middelwares/upload.middelware";


import * as userController from '../controllers/user.controller'
import { getAllDoctor } from '../repositories/user.repository';
const router =Router();

router.get("/getAllDoctor",userController.getAllDoctors)
router.get("/getDoctor/:doctorId",userController.getDoctorById)
router.post("/addDoctor",upload.single('doctorPIC'),userController.addDoctor)
router.post("/update/:doctorId",userController.updateDoctor)
router.get("/delete/:doctorId",userController.deleteDoctorById)

export default router;