import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import bcryptjs from 'bcryptjs'
import { connectDB } from './config/database.js'
import { errorHandler } from './middleware/errorHandler.js'
import { AdminAuth } from './models/index.js'

import adminRoutes from './routes/adminRoutes.js'
import leaderboardRoutes from './routes/leaderboardRoutes.js'
import playerRoutes from './routes/playerRoutes.js'
import roundRoutes from './routes/roundRoutes.js'
import scoreRoutes from './routes/scoreRoutes.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(express.json())
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || '*',
  credentials: true
}))

// Connect to MongoDB and initialize admin
await connectDB()
await initializeAdmin()

// Initialize/update admin password from ENV on every start
async function initializeAdmin() {
  try {
    const adminPassword = process.env.ADMIN_PASSWORD
    const salt = await bcryptjs.genSalt(10)
    const passwordHash = await bcryptjs.hash(adminPassword, salt)

    let existingAdmin = await AdminAuth.findOne()

    if (!existingAdmin) {
      // Create new admin
      const adminAuth = new AdminAuth({ passwordHash })
      await adminAuth.save()
      console.log('✓ Admin password initialized from ENV')
    } else {
      // Update existing admin with new password from ENV
      existingAdmin.passwordHash = passwordHash
      await existingAdmin.save()
      console.log('✓ Admin password updated from ENV')
    }
  } catch (error) {
    console.error('✗ Admin initialization error:', error.message)
  }
}

// Health check
app.get('/health', (req, res) => {
  res.json({ success: true, message: 'Server is running' })
})

// Routes
app.use('/api/admin', adminRoutes)
app.use('/api/leaderboards', leaderboardRoutes)
app.use('/api/players', playerRoutes)
app.use('/api/rounds', roundRoutes)
app.use('/api/scores', scoreRoutes)

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' })
})

// Error handler
app.use(errorHandler)

// Start server
app.listen(PORT, () => {
  console.log(`\n✓ Server running on http://localhost:${PORT}`)
  console.log(`✓ API Base URL: http://localhost:${PORT}/api`)
  console.log(`✓ Environment: ${process.env.NODE_ENV || 'development'}\n`)
})
