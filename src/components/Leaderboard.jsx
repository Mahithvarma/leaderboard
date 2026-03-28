import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ConfirmDialog from './ConfirmDialog'
import { Trash2 } from 'lucide-react'
import '../styles/leaderboard.css'

const Leaderboard = ({ leaderboard, auth }) => {
  const [confirmDelete, setConfirmDelete] = useState(null)

  const activeLb = leaderboard.getActiveLeaderboard()
  const sorted = leaderboard.getSortedPlayers()

  if (!activeLb) {
    return (
      <div className="leaderboard-empty">
        <p>📊 No leaderboard selected. Create one to get started!</p>
      </div>
    )
  }

  if (sorted.length === 0) {
    return (
      <div className="leaderboard-empty">
        <p>📊 No players yet. Add one to get started!</p>
      </div>
    )
  }

  return (
    <div className="leaderboard">
      <div className="leaderboard-header">
        <div className="rank-col">Rank</div>
        <div className="player-col">Player</div>
        <div className="score-col">Total Score</div>
        {auth.canRemovePlayer() && <div className="actions-col">Actions</div>}
      </div>

      <AnimatePresence mode="popLayout">
        {sorted.map((player, index) => {
          const rank = index + 1
          const roundCount = (activeLb.rounds || []).length
          const avgScore = roundCount > 0 ? (player.totalScore / roundCount).toFixed(1) : 0

          return (
            <motion.div
              key={player._id}
              layout
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className={`player-row rank-${rank}`}
            >
              {/* Rank */}
              <div className="player-row-rank">
                <motion.div
                  className="rank-badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                >
                  {rank}
                </motion.div>
              </div>

              {/* Player Info */}
              <div className="player-row-info">
                <div className="player-avatar" style={{ backgroundColor: player.color }}>
                  {player.avatar}
                </div>
                <div className="player-details">
                  <div className="player-name">{player.name}</div>
                  {rank <= 3 && (
                    <div className="badge" style={{ color: rank === 1 ? '#FFD700' : rank === 2 ? '#C0C0C0' : '#CD7F32' }}>
                      {rank === 1 ? 'Gold' : rank === 2 ? 'Silver' : 'Bronze'}
                    </div>
                  )}
                </div>
              </div>

              {/* Score */}
              <div className="player-row-score">
                <motion.div
                  key={player.totalScore}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring' }}
                >
                  <div className="total-score">{player.totalScore}</div>
                  {roundCount > 0 && (
                    <div className="avg-score">avg: {avgScore}</div>
                  )}
                </motion.div>
              </div>

              {/* Delete Button */}
              {auth.canRemovePlayer() && (
                <div className="player-row-actions">
                  <button
                    className="btn-remove"
                    onClick={() => setConfirmDelete(player)}
                    title="Remove player"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              )}
            </motion.div>
          )
        })}
      </AnimatePresence>

      <ConfirmDialog
        isOpen={!!confirmDelete}
        title="Remove Player?"
        message={`Are you sure you want to remove "${confirmDelete?.name}" from the leaderboard?`}
        onConfirm={() => leaderboard.removePlayer(confirmDelete._id)}
        onCancel={() => setConfirmDelete(null)}
        isDangerous={true}
      />
    </div>
  )
}

export default Leaderboard
