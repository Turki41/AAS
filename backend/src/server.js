import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './db/connectDB.js'
import authRoutes from './routes/auth.routes.js'
import cookieParser from 'cookie-parser';

dotenv.config()

const app = express()
app.use(express.json())
app.use(cookieParser());

const PORT = process.env.PORT || 4000

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.use('/api/auth', authRoutes)

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`)
    connectDB()
})