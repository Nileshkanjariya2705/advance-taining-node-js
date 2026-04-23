import * as userRepository from '../repositories/user.repository.js'

 export const getAllUser=async(req,res)=>{
  
        
        return await userRepository.getAllUser();
   

};

