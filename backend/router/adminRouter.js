import { Router } from "express";
import{adminUserDetils,editUser,deleteUser,adminLogin} from '../controller/adminController.js'
import adminAuth from "../middleware/adminAuth.js";
const adminRouter=Router()

adminRouter.get('/userDetails',adminAuth,adminUserDetils)
adminRouter.post('/editUser',adminAuth,editUser)
adminRouter.post('/deleteUser',adminAuth,deleteUser)
adminRouter.post('/login',adminLogin)


export default adminRouter