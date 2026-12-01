import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import mongoose from 'mongoose'
import './models/UserModel.js'
import logger from './middleware/logger.js'
import userRoutes from './routes/UserRoutes.js'

const app = express()
const port = Number(process.env.PORT || 5000)
const mongoUri = process.env.MONGODB_URI

app.use(logger)

app.use(helmet())
app.use(cors())
app.use(express.json())
app.use('/api/users', userRoutes)



app.use((error, req, res, next) => {
  console.error(error)

  if (res.headersSent) {
    return next(error)
  }

  return res.status(500).json({ error: 'Internal server error' })
})

const startServer = async () => {
  if (!mongoUri) {
    throw new Error('MONGODB_URI must be set in the environment')
  }

  await mongoose.connect(mongoUri)
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`)
  })
}

startServer().catch((error) => {
  console.error('Failed to start server:', error)
  process.exitCode = 1
})