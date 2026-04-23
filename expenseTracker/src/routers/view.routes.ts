import { Router } from "express";
import * as viewController from '../controllers/view.controller'

const router=Router();

router.get("/home",viewController.viewHomePage)
router.get("/view",viewController.viewPage)
router.get("/editExpense",viewController.viewEditExpense)


export default router;