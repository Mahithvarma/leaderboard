import { AdminAuth } from '../models/index.js'
import bcryptjs from 'bcryptjs'

export const verifyAdminPassword = async (req, res, next) => {
  try {
    const password = req.headers['x-admin-password']
    
    if (!password) {
      return res.status(401).json({
        success: false,
        message: 'Admin password required in x-admin-password header'
      })
    }
    
    const adminAuth = await AdminAuth.findOne()
    
    if (!adminAuth) {
      return res.status(500).json({
        success: false,
        message: 'Admin not configured'
      })
    }
    
    const isValid = await bcryptjs.compare(password, adminAuth.passwordHash)
    
    if (!isValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid admin password'
      })
    }
    
    next()
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    })
  }
}
