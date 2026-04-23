import connection from "../config/db";
import { IActivity, IUser } from "../models/user.model";



export const save=async(user:IUser):Promise<boolean>=>{
    const [result]:any= await (await connection).query(`
        insert into user (userName,userEmail,userPassword,userRole)
        values(?,?,?,?)
        `,[
            user.userName,
            user.userEmail,
            user.userPassword,
            user.userRole
        ])

        return result;
}


export const update=async(user:IUser,userId:number):Promise<boolean>=>{
    const [result]:any= await(await connection).query(`
            update user
            set userName=?,
            userEmail=?,
            userPassword=?,
            userRole=?
            where userId=?
        `,[
            user.userName,
            user.userEmail,
            user.userPassword,
            user.userRole,
            userId
        ])
        return result;
}

export const get=async(userId:number):Promise<IUser>=>{
    const [result]:any=await(await connection).query(`
            select * from user where userId=?
        `,[userId])
    return result;    
}

export const getAll=async():Promise<IUser[]>=>{
    const [result]:any=await(await connection).query(`select * from user`);
    return result
}
export const remove=async(userId:number):Promise<boolean>=>{
    const [result]:any=await(await connection).query('delete from user where userId=?',[userId])
    return result;
}

export const isEmailExist=async(userEmail:string):Promise<IUser[]>=>{
    const [result]:any= await(await connection).query(`select * from user where userEmail=?`,[userEmail]);
    return result;
}


export const addActivity=async(userId:number,date:any):Promise<boolean>=>{
    const [result]:any=await (await connection).query(`
        insert into activity (userId,loginTime) values(?,?)
        `,[userId,date])
    return result;    
}

export const getAllActivity=async():Promise<IActivity[]>=>{
    const [result]:any=await (await connection).query(`
        select * from activity 
        `)
     return result;   
}

export const setResetToken=async(userId:number,token:string):Promise<boolean>=>{
    const [result]:any=await (await connection).query(`
        update user set resetToken=? where userId=?
        `,[token,userId])
        return result;
}

export const getToken=async(userId:number):Promise<string>=>{
    const [result]:any= await(await connection).query(`
        select resetToken from user where userId=?
        
        `,[userId])

        return result;
}

export const updatePassword=async(userId:number,password:string)=>{
    const [result]:any=await(await connection).query(`
         update user set userPassword=? where userId=?
        `,[password,userId])
}

export const setRefreshToken=async(token:string,userEmail:string)=>{
    const [result]:any=await (await connection).query(`
        update user set refreshToken=? where userEmail=?
        `,[token,userEmail])
}

export const addFailAttempt=async(userId:number)=>{
    const [result]:any=await(await connection).query('update user set failAttempt=failAttempt+1 where userId=?',[userId])
    return result;
}

export const lockUser=async(userId:number,date:any)=>{
    const [result]:any=await(await connection).query('update user set isEnable=false ,lockTime=? where userId=?',[date,userId])
    return result;
}


export const unlockUser=async(userId:number)=>{
    const [result]:any=await(await connection).query('update user set isEnable=true ,lockTime=null where userId=?',[userId])
    return result;
}

export const resertFailAttempt=async(userId:number)=>{
    const [result]:any=await (await connection).query('update user set failAttempt=0 where userId=?',[userId])
    return result;
}

export const onlineUser=async (userId:number)=>{
    const [result]:any=await (await connection).query(`update user set isOnline=true where userId=?`,[userId])
    return result;
}

export const offlineUser=async (userId:number)=>{
    const [result]:any=await (await connection).query('update user set isOnline=false where userId=?',[userId])
    return result;
}

export const logoutTime=async(time:any,userId:number)=>{
    const [result]=await (await connection).query('insert into activity  (userId,logOutTime) values (?,?)',[userId,time])
    return result;
}