import { Router } from "express";
import * as userController from '../controllers/user.controller'
import passport from "../utiles/passport";
import  {getJWT}  from '../utiles/jwt';
import { ILogin, IUser } from "../models/user.model";
import * as userServie from '../services/user.service'

const authRoute=Router();
authRoute.use(passport.initialize())

authRoute.get("/checkEmail",userController.isEmailExist);
authRoute.post("/ckeckLogin",userController.login)
authRoute.post("/addUser",userController.addUser)
authRoute.post("/resetPassword",userController.resetPasswordToken)
authRoute.get("/verifyToken",userController.checkToken);
authRoute.post('/setPassword',userController.setPassword)

authRoute.get("/captcha",userController.generateCaptcha)

authRoute.get("/google",passport.authenticate('google'))
authRoute.get("/google/callback",passport.authenticate('google',{session:false}),async(req,res)=>{
    try {
         const user:IUser|undefined=req.user as any;
    const payload:ILogin={
        userEmail:user?.userEmail as string,
        userPassword:'',
    }
    const {accessToken,refereshToken}=getJWT(payload);
    res.cookie('accessToken',accessToken,{
        httpOnly:true,
        secure:true,
        maxAge:60*60*1000
    })
    await userServie.addActivity(user?.userId as number,new Date());
    res.redirect('http://localhost:8080/task')
    
    } catch (error) {
        console.log("errror during google callback",error);
        res.redirect('http://localhost:8080/login')
        
    }
   
})

export default authRoute;