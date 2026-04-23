import { IDoctor } from '../models/user.model';
import * as userService from '../services/user.service'
import { Request,Response } from 'express'

export const getAllDoctors=async(req:Request,res:Response)=>{
    console.log("-------------------get all doctor oparation start----------------------");
    
        try {
            const doctorData=await userService.fetchDoctor();
            res.status(200).json(doctorData);
        } catch (error) {
            console.log("erorr during geting user data");
            
        }
}

export const addDoctor=async(req:Request,res:Response)=>{
    console.log("--------------------doctor insert opration strart---------------------");
    
    try {
        const fileInfo:any=req.file;
        const doctorData:IDoctor=req.body;
        console.log("doctor data:",doctorData);
        console.log("doctor profile PIC:",fileInfo);

        const resultSet =  await userService.addDoctor(doctorData,fileInfo.path);
        res.status(200).json({msg:"doctor inserted success fully"})
    } catch (error) {
        console.log("error during adding doctor to database",error);
        
    }
}

export const deleteDoctorById=async(req:Request,res:Response)=>{
    console.log("---------------doctor deleting oparation start--------------------");
    try {
        const doctorId:string= req.params.doctorId as string;
        const id=parseInt(doctorId)

        if(isNaN(id)){
            res.status(404).json({msg:"id is invalid"})
        }
        const resultSet=await userService.deleteDoctorById(id);
        res.status(200).json({msg:"doctor deleted success fully"})
    } catch (error) {
        console.log("error during deleting user",error);
        
    }
}


export const getDoctorById=async(req:Request,res:Response)=>{
    console.log("----------------get doctor  by  id opration start---------------");
    
    try {
        const id:string=req.params.doctorId as string;
        const doctorId:number=parseInt(id);

        if(isNaN(doctorId)){
            res.status(404).json({msg:"doctorId is invalid"})
        }
        const doctor=await userService.getDoctorById(doctorId);
        res.status(200).json(doctor[0])

    } catch (error) {
        console.log("error during deletind doctor",error);
        
    }
}


export const updateDoctor=async(req:Request,res:Response)=>{
    console.log("----------------update doctor opration start---------------");
    try {
        const doctor:IDoctor=req.body;
         const id:string=req.params.doctorId as string;
        const doctorId:number=parseInt(id);

        console.log(doctor);
        

        await userService.updateDoctor(doctor,doctorId);
        res.status(200).json({msg:
            "doctor updated successfully..."
        })
    } catch (error) {
        console.log("error during updating doctor",error);
        
    }
}