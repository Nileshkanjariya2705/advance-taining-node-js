import  Jwt  from "jsonwebtoken";
import { ILogin } from "../models/user.model";

const secret:string = process.env.SECRET||'';

export const getJWT=(payload:ILogin)=>{
      const accessToken= Jwt.sign({
            data:payload
        },secret,{expiresIn:'1h'});

     const refereshToken= Jwt.sign({
            data:payload
        },secret,{expiresIn:'2h'});

     return {accessToken,refereshToken}   
  
}

export const verifyJWT=(token:string)=>{
      try {
            
            return  Jwt.verify(token,secret);
      } catch (error) {
            console.log(error);
            
      }
}


export const decodeToken=(token:string)=>{
      return Jwt.decode(token);
}