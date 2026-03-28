import express from 'express'
import { verifyAdminPassword } from '../middleware/adminAuth.js'
import {
  getPlayersByLeaderboard,
  createPlayer,
  getPlayer,
  updatePlayer,
  deletePlayer
} from '../controllers/playerController.js'

const router = express.Router()

router.get('/leaderboard/:leaderboardId', getPlayersByLeaderboard)
router.post('/leaderboard/:leaderboardId', verifyAdminPassword, createPlayer)
router.get('/:id', getPlayer)
router.put('/:id', verifyAdminPassword, updatePlayer)
router.delete('/:id', verifyAdminPassword, deletePlayer)

export default router
