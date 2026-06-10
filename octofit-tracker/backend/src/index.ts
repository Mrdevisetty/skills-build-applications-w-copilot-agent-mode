import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
app.use(express.json())

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/octofit'
mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err))

app.get('/', (_req, res) => res.json({ status: 'ok' }))

const PORT = Number(process.env.PORT) || 8000
app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
