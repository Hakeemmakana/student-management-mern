import User from "../model/userSchema.js"
import jwt from 'jsonwebtoken'

const adminUserDetils = async (req, res) => {
    try {
        const searchVal = req.query.searchVal || ''
        const data = await User.find({
            isAdmin: false,
            $or: [
                { name: { $regex: searchVal, $options: 'i' } },
                { email: { $regex: searchVal, $options: 'i' } }
            ]
        })
        res.json(data)

    } catch (error) {
        console.log('Error in admin user details page', error)
    }
}
const editUser = async (req, res) => {
    try {
        const { _id, email, name, password } = req.body
        const nameRejex = /^[A-Za-z ]{3,30}$/;
        const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@#$%^&*]).{6,}$/;
        if (!nameRejex.test(name)) return res.status(400).json({ message: 'enter valid name' })
        if (!passwordRegex.test(password)) return res.status(400).json({ message: 'enter storng password' })
        const result = await User.findByIdAndUpdate(_id, { name, password })
        if (!result) return res.json({ message: 'error when updata database' })
        return res.status(200).json({ message: 'User edit saved' })
    } catch (error) {
        console.log('error in edit user filed ', error)
    }
}

const deleteUser = async (req, res) => {
    try {
        const { id } = req.body
        // console.log(id)
        const deleted = await User.findByIdAndDelete(id)
        if (!deleted) {
            return res.status(401).json({ message: 'error in user delete' })
        }
        return res.status(204).json({ message: 'User Deleted successfully' })

    } catch (error) {
        console.log('error in delete user field', error)
    }
}
const adminLogin = async (req, res) => {
    try {
        const { email, password } = req.body
        const user = await User.findOne({ email, isAdmin: true })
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
console.log('error in admin login field',error)
    }
}
export {
    adminUserDetils,
    editUser,
    deleteUser,
    adminLogin
}