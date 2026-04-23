import { FieldPacket, QueryResult } from "mysql2";
import connection from "../config/db"
import { IUser } from "../models/user.model";


export const getAllUser=async():Promise<IUser[]>=>{
    const [result]:any=await (await connection).query('select * from user');
    return result;
}

export const findMail=async(email:string):Promise<IUser[]>=>{
    const [result]:any=await (await connection).query('select * from user where userEmail=?',[email])
    return result;
}


export const saveUser=async(user:IUser)=>{
    const [result]:any=await(await connection).query('insert into user (userEmail,userName) values(?,?)',[user.userEmail,user.userName])
}