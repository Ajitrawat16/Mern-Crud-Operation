import express from 'express'
import User from '../models/User.js'
import { protect } from '../middleware/auth.js';
import jwt from 'jsonwebtoken'

const router = express.Router();

//register route
router.post('/register', async (req, res) => {
    const { username, email, password } = req.body;
    try {
        if (!username || !email || !password) {
            return res.status(400).json({ message: "please Enter all fields" })
        }
        const userExists = await User.findOne({ email })
        if (userExists) {
            return res.status(400).json({ message: "User already exists" })
        }
        const user = await User.create({ username, email, password })
        const token = generateToken(user._id)
        res.status(201).json({ id: user.id, username: user.username, email: user.email, token, })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: error.message })
    }
})

//login
router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            return res.status(400).json({ message: "Please enter all fields" })
        }
        const user = await User.findOne({ email })
        const token = generateToken(user._id)
        if (!user || !(await user.matchPassword(password))) {
            return res.status(400).json({ message: "Invalid credentials" })
        }
        res.status(200).json({ id: user.id, username: user.username, email: user.email, token })
    } catch (error) {
        return res.status(500).json({ message: "Server error" })
    }
})

router.get('/profile', protect, async (req, res) => {
    res.status(200).json(req.user)
})

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "3d" })
}

export default router;