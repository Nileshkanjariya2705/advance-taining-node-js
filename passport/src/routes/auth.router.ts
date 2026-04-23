import { Router } from "express";
import * as authController from '../controllers/auth.controller'
import passport from "../middlewares/passport";
import { Url} from "url";

const authRoute=Router();
authRoute.use(passport.initialize())

authRoute.post("/login",passport.authenticate('local',{session:false}),authController.login)


authRoute.get("/loginPage",authController.singup)

authRoute.get("/google",passport.authenticate('google'));

authRoute.get("/google/callback",passport.authenticate('google',{session:false}),authController.googleCallback)

export default authRoute;