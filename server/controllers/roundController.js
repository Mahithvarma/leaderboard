import { Round, Score } from '../models/index.js'
import { validateObjectId, validateRoundData } from '../utils/validation.js'

export const getRoundsByLeaderboard = async (req, res) => {
  try {
    if (!validateObjectId(req.params.leaderboardId)) {
      return res.status(400).json({ success: false, message: 'Invalid leaderboard ID' })
    }
    
    const rounds = await Round.find({ leaderboardId: req.params.leaderboardId }).sort({ number: 1 })
    res.json({ success: true, data: rounds })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const createRound = async (req, res) => {
  try {
    if (!validateObjectId(req.params.leaderboardId)) {
      return res.status(400).json({ success: false, message: 'Invalid leaderboard ID' })
    }
    
    const errors = validateRoundData(req.body)
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors })
    }
    
    const round = new Round({
      leaderboardId: req.params.leaderboardId,
      ...req.body
    })
    await round.save()
    
    res.status(201).json({ success: true, data: round })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const getRound = async (req, res) => {
  try {
    if (!validateObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid round ID' })
    }
    
    const round = await Round.findById(req.params.id)
    if (!round) {
      return res.status(404).json({ success: false, message: 'Round not found' })
    }
    
    res.json({ success: true, data: round })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const updateRound = async (req, res) => {
  try {
    if (!validateObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid round ID' })
    }
    
    const errors = validateRoundData(req.body)
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors })
    }
    
    const round = await Round.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
    
    if (!round) {
      return res.status(404).json({ success: false, message: 'Round not found' })
    }
    
    res.json({ success: true, data: round })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const deleteRound = async (req, res) => {
  try {
    if (!validateObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid round ID' })
    }
    
    // Delete all scores for this round
    await Score.deleteMany({ roundId: req.params.id })
    
    const round = await Round.findByIdAndDelete(req.params.id)
    
    if (!round) {
      return res.status(404).json({ success: false, message: 'Round not found' })
    }
    
    res.json({ success: true, message: 'Round deleted' })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
