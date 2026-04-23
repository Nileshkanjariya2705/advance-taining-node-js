import * as viewController from '../controllers/view.controller'
import { Router } from 'express' 

const router=Router()


router.get("/doctorForm",viewController.viewDoctorForm);
router.get("/doctors",viewController.viewDoctors)
router.get("/editDoctorForm",viewController.viewEditDoctorForm);

export default router;