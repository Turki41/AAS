import express from 'express'
import { checkAuth, deleteAccount, forgotPassword, login, logout, resetPassword, signup, verifyEmail } from '../controllers/auth.controller.js'
import { protectRoute } from '../middleware/protectRoute.js'

const router = express.Router()

router.get('/check-auth', protectRoute, checkAuth)

router.post('/login', login)
router.post('/signup', signup)
router.post('/logout', logout)
router.delete('/delete-account', deleteAccount)
router.post('/verify-email', verifyEmail)
router.post('/forgot-password', forgotPassword)
router.post('/reset-password/:token', resetPassword)

export default router