import { Router } from "express";
import * as userController from '../controllers/user.controller'
import passport from '../utiles/passport';
const userRouter=Router();



userRouter.get("/getUser/:userId",userController.getUserById)
userRouter.delete('/deletUser/:userId',userController.deleteUser)
userRouter.put("/updateUser/:userId",userController.updateUser)


export default userRouter;