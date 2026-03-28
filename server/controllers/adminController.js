import bcryptjs from 'bcryptjs'
import { AdminAuth } from '../models/index.js'
import { validatePasswordData } from '../utils/validation.js'

export const loginAdmin = async (req, res) => {
  try {
    const { password } = req.body
    
    const errors = validatePasswordData({ password })
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors })
    }
    
    const adminAuth = await AdminAuth.findOne()
    if (!adminAuth) {
      return res.status(404).json({
        success: false,
        message: 'Admin not initialized. Server must be restarted.'
      })
    }
    
    const isValid = await bcryptjs.compare(password, adminAuth.passwordHash)
    if (!isValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid password'
      })
    }
    
    res.json({
      success: true,
      message: 'Login successful'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}

export const verifyAdmin = async (req, res) => {
  try {
    const adminAuth = await AdminAuth.findOne()
    
    res.json({
      success: true,
      isInitialized: !!adminAuth
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}
