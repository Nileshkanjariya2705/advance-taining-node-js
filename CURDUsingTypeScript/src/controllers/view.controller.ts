import { Request,Response } from "express"


export const viewDoctorForm=(req:Request,res:Response)=>{
    res.render("doctorForm")
}

export const viewDoctors=(req:Request,res:Response)=>{
    res.render("doctors")
}
export const viewEditDoctorForm=(req:Request,res:Response)=>{
    res.render("editDoctorForm")
}