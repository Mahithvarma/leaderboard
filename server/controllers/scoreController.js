import { Score, Player, Round } from '../models/index.js'
import { validateObjectId, validateScoreData } from '../utils/validation.js'

export const getScoresByPlayer = async (req, res) => {
  try {
    if (!validateObjectId(req.params.playerId)) {
      return res.status(400).json({ success: false, message: 'Invalid player ID' })
    }
    
    const scores = await Score.find({ playerId: req.params.playerId })
      .populate('roundId', 'name number')
    res.json({ success: true, data: scores })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const getScoresByRound = async (req, res) => {
  try {
    if (!validateObjectId(req.params.roundId)) {
      return res.status(400).json({ success: false, message: 'Invalid round ID' })
    }
    
    const scores = await Score.find({ roundId: req.params.roundId })
      .populate('playerId', 'name avatar color')
    res.json({ success: true, data: scores })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const getScore = async (req, res) => {
  try {
    if (!validateObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid score ID' })
    }
    
    const score = await Score.findById(req.params.id)
      .populate('playerId', 'name avatar color')
      .populate('roundId', 'name number')
    
    if (!score) {
      return res.status(404).json({ success: false, message: 'Score not found' })
    }
    
    res.json({ success: true, data: score })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const updateScore = async (req, res) => {
  try {
    if (!validateObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid score ID' })
    }
    
    const errors = validateScoreData(req.body)
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors })
    }
    
    const score = await Score.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('playerId', 'name avatar color')
      .populate('roundId', 'name number')
    
    if (!score) {
      return res.status(404).json({ success: false, message: 'Score not found' })
    }
    
    res.json({ success: true, data: score })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const createOrUpdateScore = async (req, res) => {
  try {
    const { playerId, roundId, score } = req.body

    if (!validateObjectId(playerId)) {
      return res.status(400).json({ success: false, message: 'Invalid player ID' })
    }

    if (!validateObjectId(roundId)) {
      return res.status(400).json({ success: false, message: 'Invalid round ID' })
    }

    // Convert to number and validate (supports decimals)
    const numericScore = Number(score)
    const errors = validateScoreData({ score: numericScore })
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors })
    }

    let scoreDoc = await Score.findOne({ playerId, roundId })

    if (scoreDoc) {
      scoreDoc.score = numericScore
      await scoreDoc.save()
    } else {
      scoreDoc = new Score({ playerId, roundId, score: numericScore })
      await scoreDoc.save()
    }

    await scoreDoc.populate('playerId', 'name avatar color')
    await scoreDoc.populate('roundId', 'name number')

    res.json({ success: true, data: scoreDoc })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

export const deleteScore = async (req, res) => {
  try {
    if (!validateObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid score ID' })
    }
    
    const score = await Score.findByIdAndDelete(req.params.id)
    
    if (!score) {
      return res.status(404).json({ success: false, message: 'Score not found' })
    }
    
    res.json({ success: true, message: 'Score deleted' })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
