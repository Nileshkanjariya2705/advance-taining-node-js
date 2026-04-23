import { connection } from "../config/db";
import { IUser } from "../models/user.model";

export const addUser=async(user:IUser):Promise<boolean>=>{
    const [result]:any= await(await connection).query(`
        insert into user_Info (userId,username,email)
        values(?,?,?)
        `,[user.userId,user.username,user.email])
        return result;
}
