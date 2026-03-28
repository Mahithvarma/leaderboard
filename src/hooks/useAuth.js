import { useState } from 'react'
import { adminAPI, setAdminPassword, clearAdminPassword } from '../services/api'

export const useAuth = () => {
  const [isAdmin, setIsAdmin] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const loginAsAdmin = async (password) => {
    try {
      setLoading(true)
      setError(null)

      const response = await adminAPI.login(password)

      if (response.success) {
        // Set the password for all future API calls
        setAdminPassword(password)
        setIsAdmin(true)
        return true
      }

      setError('Invalid password')
      return false
    } catch (err) {
      setError(err.message || 'Login failed')
      console.error('Login error:', err)
      return false
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    clearAdminPassword()
    setIsAdmin(false)
    setError(null)
  }

  const canAddPlayer = () => isAdmin
  const canRemovePlayer = () => isAdmin
  const canAddRound = () => isAdmin
  const canRemoveRound = () => isAdmin
  const canEditScores = () => isAdmin
  const canDeleteLeaderboard = () => isAdmin
  const canAddLeaderboard = () => isAdmin

  return {
    isAdmin,
    loading,
    error,
    loginAsAdmin,
    logout,
    canAddPlayer,
    canRemovePlayer,
    canAddRound,
    canRemoveRound,
    canEditScores,
    canDeleteLeaderboard,
    canAddLeaderboard
  }
}
