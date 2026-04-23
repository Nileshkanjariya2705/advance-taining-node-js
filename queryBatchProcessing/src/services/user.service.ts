import { IUser } from "../models/user.model";
import * as userRepository from '../repositories/user.repository'

export const inserUser=async(user:IUser)=>{
    return await userRepository.addUser(user)
}