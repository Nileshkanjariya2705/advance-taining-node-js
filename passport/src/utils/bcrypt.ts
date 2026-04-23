import bcrypt from 'bcrypt'

const round:number|string=process.env.ROUND as string

export const encodePassword=async(plainPassword:string)=>{
    try {
     return bcrypt.hash(plainPassword,round);
    } catch (error) {
        console.log("error during encrypt passord",error);
        
    }
}
export const comparePasswod=async(plainPassword:string,hashPassword:string)=>{
    try {
        return bcrypt.compare(plainPassword,hashPassword)
    } catch (error) {
        console.log("error during compare password",error);
        
    }
}