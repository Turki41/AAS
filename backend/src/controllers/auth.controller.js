import User from "../models/user.model.js"
import bcrypt from 'bcryptjs'
import crypto from 'crypto'
import { generateVerificationCode } from "../utils/generateVerificationCode.js"
import { generateTokenAndSetCookie } from "../utils/generateTokenAndSetCookie.js"
import { sendPasswordResetEmail, sendResetSuccessEmail, sendVerificationEmail, sendVerifiedEmail } from "../mail/emails.js"

export const checkAuth = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select('-password')

        if(!user) {
            console.log('User not found in checkAuth:', req.user._id)
            return res.status(404).json({ error: 'User not found' })
        }

        return res.status(200).json({ message: 'User is authenticated', user })
    } catch (error) {
        console.log('Error in checkAuth controller:', error)
        return res.status(500).json({ message: 'Internal server error', error: error.message })
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            console.log('Missing fields in login request')
            return res.status(400).json({ error: 'Email and password are required' })
        }

        const user = await User.findOne({ email })

        if (!user) {
            console.log('No user found with email:', email)
            return res.status(400).json({ error: 'Invalid email or password' })
        }

        const isPasswordValid = await bcrypt.compare(password, user.password)

        if (!isPasswordValid) {
            console.log('Invalid password attempt for email:', email)
            return res.status(400).json({ error: 'Invalid email or password' })
        }

        user.lastLogin = Date.now()
        await user.save()

        generateTokenAndSetCookie(res, user._id)

        return res.status(200).json({ message: 'Login successful', user })
    } catch (error) {
        console.log('Error in login controller:', error)
        return res.status(500).json({ message: 'Internal server error', error: error.message })
    }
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

        /* await sendVerificationEmail(newUser.email, verificationToken) */

        const safe = {
            usernmae: newUser.username,
            email: newUser.email,
            isVerified: newUser.isVerified
        }
        return res.status(201).json({ message: 'User created successfully', user: safe })
    } catch (error) {
        console.log('Error in signup controller:', error)
        return res.status(500).json({ message: 'Internal server error', error: error.message })
    }
}

export const logout = async (req, res) => {
    try {

        if (!req.cookies?.token) {
            console.log('No active session found during logout')
            return res.status(400).json({ error: 'No active session' })
        }

        res.clearCookie('token', {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            path: '/', // visible for all routes
        })

        return res.status(200).json({ message: 'Logged out successfully' })

    } catch (error) {
        console.log('Error in logout controller:', error)
        return res.status(500).json({ message: 'Internal server error', error: error.message })
    }
}

export const deleteAccount = async (req, res) => {

}

export const verifyEmail = async (req, res) => {
    try {
        const { code } = req.body

        const user = await User.findOne(
            {
                verificationToken: code,
                verificationTokenExpires: { $gt: Date.now() }
            })

        if (!user) {
            console.log('Invalid or expired verification code:', code)
            return res.status(400).json({ error: 'Invalid or expired verification code' })
        }

        user.isVerified = true
        user.verificationToken = undefined
        user.verificationTokenExpires = undefined

        await user.save()

        sendVerifiedEmail(user.username, user.email)

        return res.status(200).json({ message: 'Email verified successfully' })

    } catch (error) {
        console.log('Error in verifyEmail controller:', error)
        return res.status(500).json({ message: 'Internal server error', error: error.message })
    }
}

export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body

        const user = await User.findOne({ email })

        if (!user) {
            console.log('No user found with email for password reset:', email)
            return res.status(400).json({ error: 'No user found with this email' })
        }

        const resetToken = crypto.randomBytes(20).toString('hex')
        const resetTokenExpires = Date.now() + 1 * 60 * 60 * 1000 // 1 hour

        user.resetPasswordToken = resetToken
        user.resetPasswordExpires = resetTokenExpires

        await user.save()

        await sendPasswordResetEmail(user.email, `${process.env.CLIENT_URL}/reset-password/${resetToken}`)
         
        return res.status(200).json({ message: 'Password reset email sent successfully' })
    } catch (error) {
        console.log('Error in forgotPassword controller:', error)
        return res.status(500).json({ message: 'Internal server error', error: error.message })
    }
}

export const resetPassword = async (req, res) => {
    try {
        const { token } = req.params
        const { newPassword } = req.body

        const user = await User.findOne({
            resetPasswordToken: token,
            resetPasswordExpires: { $gt: Date.now()}
        })

        if(!user) {
            console.log('Invalid or expired password reset token:', token)
            return res.status(400).json({ error: 'Invalid or expired password reset token' })
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10)

        user.password = hashedPassword
        user.resetPasswordToken = undefined
        user.resetPasswordExpires = undefined

        await user.save()

        await sendResetSuccessEmail(user.email)

        return res.status(200).json({ message: 'Password reset successfully' })
    } catch (error) {
        console.log('Error in resetPassword controller:', error)
        return res.status(500).json({ message: 'Internal server error', error: error.message }) 
    }
}