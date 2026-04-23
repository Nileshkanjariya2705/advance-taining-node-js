import { IUser } from '../models/user.model';
import * as userRepository from '../repositories/user.repository'

export const getAllUser=async():Promise<IUser[]>=>{
    return await userRepository.getAllUser();
}

export const findMail=async(email:string):Promise<IUser[]>=>{
    return await userRepository.findMail(email);
}
export const addUser=async (user:IUser)=>{
    return await userRepository.saveUser(user);
}