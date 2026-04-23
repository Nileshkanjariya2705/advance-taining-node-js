import connection from "../config/db";
import { Request,Response } from "express";
import { IDoctor } from "../models/user.model";
import { FieldPacket, RowDataPacket } from "mysql2";


export const getAllDoctor=async ()=>{
         return (await connection).query("select * from doctor")
   
}


export const addDoctor=async(doctor:IDoctor,profilePic:string)=>{
        return (await connection).query(`
                insert into doctor (doctorName,doctorProfilePic,doctorEmail,doctorPhoneNumber,doctorPassword,doctorGender,doctorSpecialization,doctorBirthDate,doctorExperince)
                values(?,?,?,?,?,?,?,?,?)
                `,[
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
}

export const deleteDoctorById=async(doctorId:number)=>{
        return (await connection).query('delete from doctor where doctorId=?',[doctorId])
}

export const getDoctorById=async(doctorId:number)=>{
        return (await connection).query(`select * from doctor where doctorId=?`,[doctorId])
}


export const updateDoctor=async(doctor:IDoctor,doctorId:number)=>{
        return (await connection).query(`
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
                `,[
                        doctor.doctorName,
                        doctor.doctorEmail,
                        doctor.doctorPhoneNumber,
                        doctor.doctorPassword,
                        doctor.doctorGender,
                        doctor.specialization,
                        doctor.doctorDOB,
                        doctor.doctorExperience,
                        doctorId
                ])
}