import jwt from 'jsonwebtoken'
import User from '../models/user.model.js'

export const protectRoute = async (req, res, next) => {
    try {
        const token = req.cookies?.token

        if(!token) {
            console.log('No token found in request cookies')
            return res.status(401).json({message: 'Unauthorized: No token found'})
        }

        const decoded = jwt.verify(token, process.env.SECRET_KEY)

        const user = await User.findById(decoded.userId)

        if(!user) {
            console.log('No user found for the provided token')
            return res.status(401).json({message: 'Unauthorized: Invalid token'})
        }
        
        req.user = {...user._doc}
        
        next()
    } catch (error) {
        console.log('Error in protectRoute middleware:', error)
        return res.status(500).json({message: 'Internal server error', error: error.message})
    }
}