import { Leaderboard, Player, Round, Score } from '../models/index.js'
import { validateObjectId, validateLeaderboardData } from '../utils/validation.js'

// Helper function to populate leaderboard with players, rounds, and scores
const populateLeaderboardData = async (leaderboard) => {
  const leaderboardObj = leaderboard.toObject ? leaderboard.toObject() : leaderboard

  // Fetch all players for this leaderboard
  const players = await Player.find({ leaderboardId: leaderboard._id })

  // Fetch all rounds for this leaderboard
  const rounds = await Round.find({ leaderboardId: leaderboard._id }).sort({ number: 1 })

  // For each player, fetch and aggregate their scores
  const playersWithScores = await Promise.all(
    players.map(async (player) => {
      const playerObj = player.toObject ? player.toObject() : player

      // Fetch all scores for this player
      const scores = await Score.find({ playerId: player._id })

      // Create a map of roundId -> score for easier access
      const scoresMap = {}
      let totalScore = 0

      scores.forEach(score => {
        scoresMap[score.roundId.toString()] = score.score
        totalScore += score.score
      })

      playerObj.scores = scoresMap
      playerObj.totalScore = totalScore

      return playerObj
    })
  )

  leaderboardObj.players = playersWithScores
  leaderboardObj.rounds = rounds.map(r => r.toObject ? r.toObject() : r)

  return leaderboardObj
}

export const getAllLeaderboards = async (req, res) => {
  try {
    const leaderboards = await Leaderboard.find().sort({ createdAt: -1 })

    // Populate each leaderboard with players, rounds, and scores
    const populatedLeaderboards = await Promise.all(
      leaderboards.map(lb => populateLeaderboardData(lb))
    )

    res.json({ success: true, data: populatedLeaderboards })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const createLeaderboard = async (req, res) => {
  try {
    const errors = validateLeaderboardData(req.body)
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors })
    }

    const leaderboard = new Leaderboard(req.body)
    await leaderboard.save()

    // Populate with empty players and rounds
    const populatedLb = await populateLeaderboardData(leaderboard)

    res.status(201).json({ success: true, data: populatedLb })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const getLeaderboard = async (req, res) => {
  try {
    if (!validateObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid leaderboard ID' })
    }

    const leaderboard = await Leaderboard.findById(req.params.id)
    if (!leaderboard) {
      return res.status(404).json({ success: false, message: 'Leaderboard not found' })
    }

    // Populate with players, rounds, and scores
    const populatedLb = await populateLeaderboardData(leaderboard)

    res.json({ success: true, data: populatedLb })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const updateLeaderboard = async (req, res) => {
  try {
    if (!validateObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid leaderboard ID' })
    }

    const errors = validateLeaderboardData(req.body)
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors })
    }

    const leaderboard = await Leaderboard.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!leaderboard) {
      return res.status(404).json({ success: false, message: 'Leaderboard not found' })
    }

    // Populate with players, rounds, and scores
    const populatedLb = await populateLeaderboardData(leaderboard)

    res.json({ success: true, data: populatedLb })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const deleteLeaderboard = async (req, res) => {
  try {
    if (!validateObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid leaderboard ID' })
    }
    
    // Delete all related data
    const players = await Player.find({ leaderboardId: req.params.id })
    const playerIds = players.map(p => p._id)
    
    await Score.deleteMany({ playerId: { $in: playerIds } })
    await Player.deleteMany({ leaderboardId: req.params.id })
    await Round.deleteMany({ leaderboardId: req.params.id })
    
    const leaderboard = await Leaderboard.findByIdAndDelete(req.params.id)
    
    if (!leaderboard) {
      return res.status(404).json({ success: false, message: 'Leaderboard not found' })
    }
    
    res.json({ success: true, message: 'Leaderboard deleted' })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const getLeaderboardStats = async (req, res) => {
  try {
    if (!validateObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid leaderboard ID' })
    }
    
    const leaderboard = await Leaderboard.findById(req.params.id)
    if (!leaderboard) {
      return res.status(404).json({ success: false, message: 'Leaderboard not found' })
    }
    
    const playersCount = await Player.countDocuments({ leaderboardId: req.params.id })
    const roundsCount = await Round.countDocuments({ leaderboardId: req.params.id })
    
    res.json({
      success: true,
      data: {
        leaderboard,
        playersCount,
        roundsCount
      }
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
