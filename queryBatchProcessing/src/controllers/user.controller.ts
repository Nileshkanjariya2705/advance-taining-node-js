import { Request, Response } from "express";
import { createRandomUser } from "../common/faker";
import { faker } from "@faker-js/faker";
import { getData, setData } from "../common/data";
import * as userService from '../services/user.service'

export const generateUser=async(req:Request,res:Response)=>{
        try {
        const users:any=await faker.helpers.multiple(createRandomUser,{count:50000})
        setData(users)
        res.status(200).json(users)
             
        } catch (error) {
               res.status(404).json("can not genrate data") 
        }
  
        
}

export const addUser=async(req:Request,res:Response)=>{
        try {
                console.log("--------inserting data-------------");
                
                const users:any=getData();
                const length=users.length;
                console.log(length);
                
                const limit=1000;
                const split=length/limit;

                
               for(let i=0; i<users.length;  i=i+1000){
                
                for(let j=i; j<i+1000; j++){
                        await userService.inserUser(users[j])
                }
                setTimeout(() => {
                        console.log(`next recorde wil bee ${i+1000} and ${i+2000}`);
                        
                        console.log("------------------please wait for few minit--------------------");
                        
                }, 10000);
               
                
               }

                
        } catch (error) {
                console.log("connection fail",error);
                
                res.status(404).json("can not insert user")
        }
}