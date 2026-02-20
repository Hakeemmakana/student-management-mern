import express from 'express'
import { Router } from 'express'
import { registerUser,loginUser,loadUser,uploadImage} from '../controller/userController.js'
import userAuth from '../middleware/userAuth.js'
const userRouter =Router()


userRouter.post('/register',registerUser)
userRouter.post('/login',loginUser)
userRouter.post('/uploadImage',userAuth,uploadImage)
userRouter.get('/profile',userAuth,loadUser)





export default userRouter


