import { useState, useEffect, useCallback } from 'react'
import {
  leaderboardAPI,
  playerAPI,
  roundAPI,
  scoreAPI,
  setAdminPassword
} from '../services/api'

const colors = [
  '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', '#98D8C8',
  '#F7DC6F', '#BB8FCE', '#85C1E2', '#F8B739', '#52B788'
]

export const useLeaderboard = () => {
  const [leaderboards, setLeaderboards] = useState([])
  const [activeLeaderboardId, setActiveLeaderboardId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Load all leaderboards on mount
  useEffect(() => {
    loadLeaderboards()
  }, [])

  const loadLeaderboards = useCallback(async () => {
    try {
      setLoading(true)
      const response = await leaderboardAPI.getAll()
      if (response.data && response.data.length > 0) {
        setLeaderboards(response.data)
        setActiveLeaderboardId(response.data[0]._id)
      } else {
        setLeaderboards([])
        setActiveLeaderboardId(null)
      }
      setError(null)
    } catch (err) {
      console.error('Error loading leaderboards:', err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [])

  const getActiveLeaderboard = useCallback(() => {
    return leaderboards.find(lb => lb._id === activeLeaderboardId) || null
  }, [leaderboards, activeLeaderboardId])

  const addLeaderboard = useCallback(async (name) => {
    try {
      const response = await leaderboardAPI.create({ name })
      if (response.data) {
        setLeaderboards(prev => [...prev, response.data])
        setActiveLeaderboardId(response.data._id)
      }
      return response.data
    } catch (err) {
      console.error('Error creating leaderboard:', err)
      throw err
    }
  }, [])

  const deleteLeaderboard = useCallback(async (id) => {
    try {
      await leaderboardAPI.delete(id)
      setLeaderboards(prev => prev.filter(lb => lb._id !== id))
      if (activeLeaderboardId === id) {
        const remaining = leaderboards.filter(lb => lb._id !== id)
        setActiveLeaderboardId(remaining[0]?._id || null)
      }
    } catch (err) {
      console.error('Error deleting leaderboard:', err)
      throw err
    }
  }, [activeLeaderboardId, leaderboards])

  const switchLeaderboard = useCallback((id) => {
    setActiveLeaderboardId(id)
  }, [])

  const addPlayer = useCallback(async (name) => {
    if (!activeLeaderboardId) throw new Error('No active leaderboard')
    try {
      const avatarText = name.substring(0, 2).toUpperCase()
      const color = colors[Math.floor(Math.random() * colors.length)]

      const response = await playerAPI.create(activeLeaderboardId, {
        name,
        avatar: avatarText,
        color
      })

      // Optimistically update local state
      setLeaderboards(prev =>
        prev.map(lb =>
          lb._id === activeLeaderboardId
            ? { ...lb, players: [...(lb.players || []), { ...response.data, scores: {}, totalScore: 0 }] }
            : lb
        )
      )

      return response.data
    } catch (err) {
      console.error('Error adding player:', err)
      throw err
    }
  }, [activeLeaderboardId])

  const removePlayer = useCallback(async (playerId) => {
    try {
      await playerAPI.delete(playerId)

      // Optimistically update local state
      setLeaderboards(prev =>
        prev.map(lb =>
          lb._id === activeLeaderboardId
            ? { ...lb, players: (lb.players || []).filter(p => p._id !== playerId) }
            : lb
        )
      )
    } catch (err) {
      console.error('Error removing player:', err)
      throw err
    }
  }, [activeLeaderboardId])

  const addRound = useCallback(async (name) => {
    if (!activeLeaderboardId) throw new Error('No active leaderboard')
    try {
      const activeLb = getActiveLeaderboard()
      const roundNumber = (activeLb?.rounds?.length || 0) + 1

      const response = await roundAPI.create(activeLeaderboardId, {
        name: name || `Round ${roundNumber}`,
        number: roundNumber
      })

      // Optimistically update local state
      setLeaderboards(prev =>
        prev.map(lb =>
          lb._id === activeLeaderboardId
            ? { ...lb, rounds: [...(lb.rounds || []), response.data] }
            : lb
        )
      )

      return response.data
    } catch (err) {
      console.error('Error adding round:', err)
      throw err
    }
  }, [activeLeaderboardId, getActiveLeaderboard])

  const deleteRound = useCallback(async (roundId) => {
    try {
      await roundAPI.delete(roundId)

      // Optimistically update local state
      setLeaderboards(prev =>
        prev.map(lb =>
          lb._id === activeLeaderboardId
            ? {
                ...lb,
                rounds: (lb.rounds || []).filter(r => r._id !== roundId),
                players: (lb.players || []).map(p => ({
                  ...p,
                  scores: Object.fromEntries(
                    Object.entries(p.scores || {}).filter(([rId]) => rId !== roundId)
                  ),
                  totalScore: Object.entries(p.scores || {})
                    .filter(([rId]) => rId !== roundId)
                    .reduce((sum, [, score]) => sum + score, 0)
                }))
              }
            : lb
        )
      )
    } catch (err) {
      console.error('Error deleting round:', err)
      throw err
    }
  }, [activeLeaderboardId])

  const updateScore = useCallback(async (playerId, roundId, score) => {
    try {
      const scoreValue = parseInt(score) || 0

      await scoreAPI.createOrUpdate({
        playerId,
        roundId,
        score: scoreValue
      })

      // Optimistically update local state
      setLeaderboards(prev =>
        prev.map(lb =>
          lb._id === activeLeaderboardId
            ? {
                ...lb,
                players: (lb.players || []).map(p =>
                  p._id === playerId
                    ? {
                        ...p,
                        scores: { ...p.scores, [roundId]: scoreValue },
                        totalScore: Object.entries({ ...p.scores, [roundId]: scoreValue })
                          .reduce((sum, [, s]) => sum + s, 0)
                      }
                    : p
                )
              }
            : lb
        )
      )
    } catch (err) {
      console.error('Error updating score:', err)
      throw err
    }
  }, [activeLeaderboardId])

  const getSortedPlayers = useCallback(() => {
    const activeLb = getActiveLeaderboard()
    if (!activeLb || !activeLb.players) return []

    return [...activeLb.players].sort((a, b) => {
      const aTotal = a.totalScore || 0
      const bTotal = b.totalScore || 0
      return bTotal - aTotal
    })
  }, [getActiveLeaderboard])

  const getPlayerRank = useCallback((playerId) => {
    return getSortedPlayers().findIndex(p => p._id === playerId) + 1
  }, [getSortedPlayers])

  return {
    leaderboards,
    activeLeaderboardId,
    loading,
    error,
    getActiveLeaderboard,
    addLeaderboard,
    deleteLeaderboard,
    switchLeaderboard,
    addPlayer,
    removePlayer,
    addRound,
    deleteRound,
    updateScore,
    getSortedPlayers,
    getPlayerRank,
    reloadLeaderboards: loadLeaderboards
  }
}
