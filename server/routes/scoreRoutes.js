import express from 'express'
import { verifyAdminPassword } from '../middleware/adminAuth.js'
import {
  getScoresByPlayer,
  getScoresByRound,
  getScore,
  updateScore,
  createOrUpdateScore,
  deleteScore
} from '../controllers/scoreController.js'

const router = express.Router()

router.get('/player/:playerId', getScoresByPlayer)
router.get('/round/:roundId', getScoresByRound)
router.post('/', verifyAdminPassword, createOrUpdateScore)
router.get('/:id', getScore)
router.put('/:id', verifyAdminPassword, updateScore)
router.delete('/:id', verifyAdminPassword, deleteScore)

export default router
