import express from 'express'
import { deleteAccount, forgotPassword, login, logout, signup, verifyEmail } from '../controllers/auth.controller.js'

const router = express.Router()

router.post('/login', login)
router.post('/signup', signup)
router.post('/logout', logout)
router.delete('/delete-account', deleteAccount)
router.post('/verify-email', verifyEmail)
router.post('/forgot-password', forgotPassword)

export default router