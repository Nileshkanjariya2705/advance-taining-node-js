import jwt from 'jsonwebtoken';
import { ILogin } from '../models/user.model';

const secret:string=process.env.TOKEN_SECRET||''

export const generateToken=async(payLoad:ILogin)=>{
    try {
        return  jwt.sign(payLoad,secret);
    } catch (error) {
        console.log("jwt token genarate error",error);
        
    }
}

export const verifyToken=async(token:string)=>{
    try {
        return jwt.verify(token,secret);
    } catch (error) {
        console.log("error during verify jwt token",error);
        
    }
}