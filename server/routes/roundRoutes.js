import express from 'express'
import { verifyAdminPassword } from '../middleware/adminAuth.js'
import {
  getRoundsByLeaderboard,
  createRound,
  getRound,
  updateRound,
  deleteRound
} from '../controllers/roundController.js'

const router = express.Router()

router.get('/leaderboard/:leaderboardId', getRoundsByLeaderboard)
router.post('/leaderboard/:leaderboardId', verifyAdminPassword, createRound)
router.get('/:id', getRound)
router.put('/:id', verifyAdminPassword, updateRound)
router.delete('/:id', verifyAdminPassword, deleteRound)

export default router
