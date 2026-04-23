import { Router } from "express";
import * as viewController from '../controllers/view.controller'
const viewRouter=Router();

viewRouter.get("/",viewController.viewHomePage)

export default viewRouter;