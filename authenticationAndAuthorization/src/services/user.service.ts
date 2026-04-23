import { asyncWrapProviders } from "node:async_hooks";
import { IActivity, IUser } from "../models/user.model";
import * as userRepository from '../repositories/user.repository'

export const saveUser=async(user:IUser):Promise<boolean>=>{
    return await userRepository.save(user)
}

export const editUser=async(user:IUser,userId:number):Promise<boolean>=>{
    return await userRepository.update(user,userId);
}
export const deleteUser=async(userId:number):Promise<boolean>=>{
    return await userRepository.remove(userId);
}

export const getUser=async(userId:number):Promise<IUser>=>{
    return await userRepository.get(userId);
}

export const getAllUser=async():Promise<IUser[]>=>{
    return await userRepository.getAll();
}
export const exist=async(userEmail:string):Promise<IUser[]>=>{
    return await userRepository.isEmailExist(userEmail);
}

export const addActivity=async(userId:number,date:any):Promise<boolean>=>{
    return await userRepository.addActivity(userId,date);
}

export const getAllActivity=async():Promise<IActivity[]>=>{
    return await userRepository.getAllActivity();
}

export const setResetToken=async(userId:number,token:string)=>{
    return await userRepository.setResetToken(userId,token);
}

export const getToken=async(userId:number):Promise<string>=>{
    return await userRepository.getToken(userId);
}

export const setPassword=async(userId:number,password:string)=>{
    return await userRepository.updatePassword(userId,password);
}

export const setRefreshTokne=async(token:string,userEmail:string)=>{
    return await userRepository.setRefreshToken(token,userEmail)
}

export const addFailAttempt=async (userId:number)=>{
    return await userRepository.addFailAttempt(userId)
}
export const lockUser=async(userId:number,date:any)=>{
    return await userRepository.lockUser(userId,date)
}

export const unlockUser=async(userId:number)=>{
    return await userRepository.unlockUser(userId);
}

export const resertFailAttempt=async(userId:number)=>{
    return await userRepository.resertFailAttempt(userId)
}


export const setOnline=async(usreId:number)=>{
    return await userRepository.onlineUser(usreId);
}



export const setOffline=async(usreId:number)=>{
    return await userRepository.offlineUser(usreId);
}

export const logOutTime=async(time:any,userId:number)=>{
    return await userRepository.logoutTime(time,userId)
}