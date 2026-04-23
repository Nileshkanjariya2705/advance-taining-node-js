import { Router } from "express";
import * as userController from '../controllers/user.controller'
const adminRouter=Router();


adminRouter.get("/getAllUser",userController.getAllUser)
adminRouter.get("/getAllActivity",userController.getAllActivity)


export default adminRouter;