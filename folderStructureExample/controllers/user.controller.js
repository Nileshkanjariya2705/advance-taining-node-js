import * as userService from '../services/user.service.js'

export const getAllUserData=async(req,res)=>{
    try {
        const data=await userService.getAllUser();
        res.json(data)
    } catch (err) {
        res.status(404).json("data not found")
    }
   
}