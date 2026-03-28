import { useState } from 'react'
import { Plus, ChevronDown, Trash2 } from 'lucide-react'
import ScoreInput from './ScoreInput'
import ConfirmDialog from './ConfirmDialog'
import '../styles/round-manager.css'

const RoundManager = ({ leaderboard, auth }) => {
  const [expandedRound, setExpandedRound] = useState(null)
  const [newRoundName, setNewRoundName] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(null)

  const activeLb = leaderboard.getActiveLeaderboard()

  const handleAddRound = async () => {
    try {
      await leaderboard.addRound(newRoundName)
      setNewRoundName('')
    } catch (err) {
      console.error('Error adding round:', err)
    }
  }

  if (!activeLb) {
    return (
      <div className="round-manager">
        <h3>📋 Rounds & Scores</h3>
        <p className="empty-state">Create a leaderboard first</p>
      </div>
    )
  }

  const rounds = activeLb.rounds || []
  const players = activeLb.players || []

  return (
    <div className="round-manager">
      <h3>📋 Rounds & Scores</h3>

      {auth.canAddRound() && (
        <div className="add-round">
          <input
            type="text"
            placeholder="Round name (optional)"
            value={newRoundName}
            onChange={(e) => setNewRoundName(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddRound()}
            disabled={false}
          />
          <button
            className="btn btn-secondary"
            onClick={handleAddRound}
            disabled={false}
          >
            <Plus size={16} /> Add Round
          </button>
        </div>
      )}

      {rounds.length === 0 ? (
        <p className="empty-state">No rounds yet. Add one to start!</p>
      ) : (
        <div className="rounds-list">
          {rounds.map((round) => (
            <div key={round._id} className="round-item">
              <div className="round-header-wrapper">
                <button
                  className="round-header"
                  onClick={() => setExpandedRound(expandedRound === round._id ? null : round._id)}
                >
                  <ChevronDown
                    size={18}
                    className={expandedRound === round._id ? 'expanded' : ''}
                  />
                  <span>{round.name}</span>
                </button>
                {auth.canRemoveRound() && (
                  <button
                    className="btn-delete-round"
                    onClick={() => setConfirmDelete(round)}
                    title="Delete round"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>

              {expandedRound === round._id && (
                <div className="round-scores">
                  {players.map((player) => (
                    <ScoreInput
                      key={`${round._id}-${player._id}`}
                      player={player}
                      round={round}
                      currentScore={player.scores?.[round._id] || 0}
                      onUpdate={(score) => leaderboard.updateScore(player._id, round._id, score)}
                      isReadOnly={!auth.canEditScores()}
                    />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={!!confirmDelete}
        title="Delete Round?"
        message={`Are you sure you want to delete "${confirmDelete?.name}"? This will remove all scores for this round.`}
        onConfirm={() => leaderboard.deleteRound(confirmDelete._id)}
        onCancel={() => setConfirmDelete(null)}
        isDangerous={true}
      />
    </div>
  )
}

export default RoundManager
