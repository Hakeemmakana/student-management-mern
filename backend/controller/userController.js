
import uservalidation from "../validation/userValidation.js"
import User from "../model/userSchema.js"
import jwt from 'jsonwebtoken'
import cloudinary from "../util/claudinery.js"



const registerUser = async (req, res) => {
    try {
        const data = req.body
        const { name, email, password } = data
        if (!uservalidation(data).status) {
            const result = uservalidation(data)
            return res.status(400).json({ message: "something went wrong" })
        }
        const userExist = await User.findOne({ email })
        if (userExist) {
            return res.status(409).json({ message: "User already exists" })
        }
        const image = ''
        const newUser = new User({ name, email, password, image })
        await newUser.save()
        return res.status(200).json({ message: "Successfully registered" });


    } catch (error) {
        console.log('error occrued in user registration field', error)
    }


}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email })
        if (!user) return res.status(404).json({ message: 'User not find' })
        if (user.password !== password) return res.status(401).json({ message: 'Password didnt match' })

        const token = jwt.sign(
            { id: user._id, email: user.email, isAdmin: user.isAdmin },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            message: 'Login successful',
            token
        })
    } catch (error) {
        console.log('error occured in lgoin ', error)
    }
}
const loadUser = async (req, res) => {
    try {
        const user = await User.findOne({ _id: req.user.id })
        return res.json({ user })
    } catch (error) {
        console.log('error occured in load user page')
    }
}
const uploadImage = async (req, res) => {
    try {
        console.log(req.body.userId)
        const userId=req.body.userId
        const file=req.body.image
        if (!file) {
            return res.status(400).json({ message: "No image provided" });
        }
         const result = await cloudinary.uploader.upload(file, {
            folder: "user_profiles",
        });
        const uploaded=await User.findByIdAndUpdate(userId,{image:result.secure_url})
        return res.status(200).json({
            message: "Image uploaded successfully",
            url: result.secure_url,
        });

    } catch (error) {
        console.log('error in upload image filed ', error)
    }
}


export {
    registerUser,
    loginUser,
    loadUser,
    uploadImage
}