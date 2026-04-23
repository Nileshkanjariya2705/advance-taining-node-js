import { IDoctor } from '../models/user.model';
import * as userRepository from '../repositories/user.repository'

import { Request,Response } from 'express'


export const fetchDoctor=async()=>{
    const users=await userRepository.getAllDoctor();

    if(!users){
        throw new Error("user not found")
    }
    return users;

}


export const addDoctor=async(doctor:IDoctor,profilePIC:string)=>{
    return await userRepository.addDoctor(doctor,profilePIC)
}

export const deleteDoctorById=async(id:number)=>{
      return await  userRepository.deleteDoctorById(id);
}

export const getDoctorById=async(doctorId:number)=>{
    return await userRepository.getDoctorById(doctorId);
}

export const updateDoctor=async(doctor:IDoctor,doctorId:number)=>{
    return await userRepository.updateDoctor(doctor,doctorId);
}