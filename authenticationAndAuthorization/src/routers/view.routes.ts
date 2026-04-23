import { Router } from "express";
import * as viewController from '../controllers/view.controller'
const viewRouter=Router();

viewRouter.get("/login",viewController.viewLogin);
viewRouter.get("/register",viewController.viewRegister);
viewRouter.get("/home",viewController.viewHome);
viewRouter.get("/logout",viewController.logout)
viewRouter.get("/activity",viewController.activity)
viewRouter.get("/verify",viewController.verifyPage)
viewRouter.get("/reset",viewController.resetPage)
viewRouter.get("/admin/login",viewController.adminLogin)
viewRouter.get("/task",viewController.task)

export default viewRouter;