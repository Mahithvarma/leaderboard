import { motion } from 'framer-motion'
import { Crown, Medal } from 'lucide-react'
import '../styles/player-card.css'

const PlayerCard = ({ player, rank, roundCount }) => {
  const getRankBadge = (rank) => {
    if (rank === 1) return { icon: Crown, label: 'Gold', color: '#FFD700' }
    if (rank === 2) return { icon: Medal, label: 'Silver', color: '#C0C0C0' }
    if (rank === 3) return { icon: Medal, label: 'Bronze', color: '#CD7F32' }
    return null
  }

  const badge = getRankBadge(rank)
  const avgScore = roundCount > 0 ? (player.totalScore / roundCount).toFixed(1) : 0

  return (
    <div className="player-card">
      <motion.div
        className="rank-badge"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      >
        {rank}
      </motion.div>

      <div className="player-avatar" style={{ backgroundColor: player.color }}>
        {player.avatar}
      </div>

      <div className="player-info">
        <div className="player-name">{player.name}</div>
        {badge && (
          <div className="badge" style={{ color: badge.color }}>
            {badge.label}
          </div>
        )}
      </div>

      <motion.div
        className="score-display"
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
  )
}

export default PlayerCard
