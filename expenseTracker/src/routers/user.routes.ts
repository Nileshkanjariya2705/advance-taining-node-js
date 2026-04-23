import { Router } from "express";
import * as userController from '../controllers/user.controller'

const router=Router();

router.post("/addExpense",userController.addExpense)
router.get("/getAllExpense",userController.getAllExpens)
router.get("/getExpense/:expenseId",userController.getExpenseById)
router.delete("/deleteExpense/:expenseId",userController.deleteExpenseById)
router.put("/updateExpense/:expenseId",userController.updateExpense)

export default router;