import User from "../models/user.model.js"
import bcrypt from 'bcryptjs'
import { generateVerificationCode } from "../utils/generateVerificationCode.js"
import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js"
import { sendVerificationEmail, sendVerifiedEmail } from "../mail/emails.js"

export const login = async (req, res) => {

}

export const signup = async (req, res) => {
    try {
        const { username, email, password } = req.body

        if (!username || !email || !password) {
            console.log('Missing fields in signup request')
            throw new Error('All fields are required')
        }

        const user = await User.findOne({ email })

        if (user) {
            console.log('User already exists with email:', email)
            return res.status(400).json({ error: 'User already exists' })
        }

        const verificationToken = generateVerificationCode()
        const hashedPassword = await bcrypt.hash(password, 10)

        const newUser = await User.create({
            username,
            email,
            password: hashedPassword,
            verificationToken,
            verificationTokenExpires: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
        })

        generateTokenAndSetCookie(res, newUser._id)

        await sendVerificationEmail(newUser.email, verificationToken)

        return res.status(201).json({ message: 'User created successfully', user: newUser })
    } catch (error) {
        console.log('Error in signup controller:', error)
        return res.status(500).json({ error: error.message })
    }
}

export const logout = async (req, res) => {

}

export const verifyEmail = async (req, res) => {
    try {
        const { code } = req.body

        const user = await User.findOne(
            {
                verificationToken: code,
                verificationTokenExpires: { $gt: Date.now() }
            })

            if(!user) {
                console.log('Invalid or expired verification code:', code)
                return res.status(400).json({ error: 'Invalid or expired verification code'})
            }

            user.isVerified = true
            user.verificationToken = undefined
            user.verificationTokenExpires = undefined

            await user.save()

            sendVerifiedEmail(user.username, user.email)

            return res.status(200).json({ message: 'Email verified successfully' })

    } catch (error) {
        console.log('Error in verifyEmail controller:', error)
        return res.status(500).json({ error: error.message })
    }
}