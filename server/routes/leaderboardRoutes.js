import express from 'express'
import { verifyAdminPassword } from '../middleware/adminAuth.js'
import {
  getAllLeaderboards,
  createLeaderboard,
  getLeaderboard,
  updateLeaderboard,
  deleteLeaderboard,
  getLeaderboardStats
} from '../controllers/leaderboardController.js'

const router = express.Router()

router.get('/', getAllLeaderboards)
router.post('/', verifyAdminPassword, createLeaderboard)
router.get('/:id', getLeaderboard)
router.put('/:id', verifyAdminPassword, updateLeaderboard)
router.delete('/:id', verifyAdminPassword, deleteLeaderboard)
router.get('/:id/stats', getLeaderboardStats)

export default router
