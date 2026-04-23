import { Router } from "express";
import * as userController from '../controllers/user.controller'
const userRouter=Router();

userRouter.get("/createUsers",userController.generateUser)
userRouter.post("/addUser",userController.addUser)

export default userRouter;