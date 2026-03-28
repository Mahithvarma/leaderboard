import { useState } from 'react'
import { Plus, X } from 'lucide-react'
import ConfirmDialog from './ConfirmDialog'
import '../styles/tabs.css'

const LeaderboardTabs = ({ leaderboard, auth }) => {
  const [showNewTab, setShowNewTab] = useState(false)
  const [newName, setNewName] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(null)

  const handleAddLeaderboard = async () => {
    if (newName.trim()) {
      try {
        await leaderboard.addLeaderboard(newName.trim())
        setNewName('')
        setShowNewTab(false)
      } catch (err) {
        console.error('Error adding leaderboard:', err)
      }
    }
  }

  if (leaderboard.loading) {
    return <div className="tabs-container"><p>Loading...</p></div>
  }

  return (
    <div className="tabs-container">
      <div className="tabs">
        {leaderboard.leaderboards.map((lb) => (
          <div
            key={lb._id}
            className={`tab ${lb._id === leaderboard.activeLeaderboardId ? 'active' : ''}`}
          >
            <button
              className="tab-label"
              onClick={() => leaderboard.switchLeaderboard(lb._id)}
            >
              {lb.name}
            </button>
            {auth.canDeleteLeaderboard() && leaderboard.leaderboards.length > 1 && (
              <button
                className="tab-close"
                onClick={() => setConfirmDelete(lb)}
                title="Delete leaderboard"
              >
                <X size={14} />
              </button>
            )}
          </div>
        ))}

        {auth.canAddLeaderboard() && (
          <>
            {showNewTab ? (
              <div className="new-tab-input">
                <input
                  type="text"
                  placeholder="Name"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddLeaderboard()}
                  autoFocus
                />
                <button onClick={handleAddLeaderboard} className="btn-mini">✓</button>
                <button onClick={() => setShowNewTab(false)} className="btn-mini">✕</button>
              </div>
            ) : (
              <button
                className="tab-add"
                onClick={() => setShowNewTab(true)}
                title="New leaderboard"
              >
                <Plus size={16} />
              </button>
            )}
          </>
        )}
      </div>

      <ConfirmDialog
        isOpen={!!confirmDelete}
        title="Delete Leaderboard?"
        message={`Are you sure you want to delete "${confirmDelete?.name}"? This action cannot be undone.`}
        onConfirm={() => leaderboard.deleteLeaderboard(confirmDelete._id)}
        onCancel={() => setConfirmDelete(null)}
        isDangerous={true}
      />
    </div>
  )
}

export default LeaderboardTabs
