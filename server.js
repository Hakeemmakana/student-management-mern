import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import mongoose from 'mongoose'
import userRouter from './backend/router/userRouter.js'
import adminRouter from './backend/router/adminRouter.js'

dotenv.config()

const app = express()


mongoose.connect(process.env.MONGO_URL)
.then(() => console.log('MongoDB connected'))
.catch((err) => console.log('MongoDB connection error:', err));


app.use(cors())
app.use(express.json({ limit: "10mb" }))
app.use(express.urlencoded({ extended: true, limit: "10mb" }))

app.use('/user', userRouter)
app.use('/admin',adminRouter)

app.listen(process.env.PORT, () => {
    console.log('server started started ')
})
