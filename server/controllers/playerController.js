import { Player, Score } from '../models/index.js'
import { validateObjectId, validatePlayerData } from '../utils/validation.js'

export const getPlayersByLeaderboard = async (req, res) => {
  try {
    if (!validateObjectId(req.params.leaderboardId)) {
      return res.status(400).json({ success: false, message: 'Invalid leaderboard ID' })
    }
    
    const players = await Player.find({ leaderboardId: req.params.leaderboardId })
    res.json({ success: true, data: players })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const createPlayer = async (req, res) => {
  try {
    if (!validateObjectId(req.params.leaderboardId)) {
      return res.status(400).json({ success: false, message: 'Invalid leaderboard ID' })
    }
    
    const errors = validatePlayerData(req.body)
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors })
    }
    
    const player = new Player({
      leaderboardId: req.params.leaderboardId,
      ...req.body
    })
    await player.save()
    
    res.status(201).json({ success: true, data: player })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const getPlayer = async (req, res) => {
  try {
    if (!validateObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid player ID' })
    }
    
    const player = await Player.findById(req.params.id)
    if (!player) {
      return res.status(404).json({ success: false, message: 'Player not found' })
    }
    
    res.json({ success: true, data: player })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const updatePlayer = async (req, res) => {
  try {
    if (!validateObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid player ID' })
    }
    
    const errors = validatePlayerData(req.body)
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors })
    }
    
    const player = await Player.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
    
    if (!player) {
      return res.status(404).json({ success: false, message: 'Player not found' })
    }
    
    res.json({ success: true, data: player })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const deletePlayer = async (req, res) => {
  try {
    if (!validateObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid player ID' })
    }
    
    // Delete all scores for this player
    await Score.deleteMany({ playerId: req.params.id })
    
    const player = await Player.findByIdAndDelete(req.params.id)
    
    if (!player) {
      return res.status(404).json({ success: false, message: 'Player not found' })
    }
    
    res.json({ success: true, message: 'Player deleted' })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
