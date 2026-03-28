import { useState, useRef, useEffect } from 'react'
import { useLeaderboard } from './hooks/useLeaderboard'
import { useAuth } from './hooks/useAuth'
import Leaderboard from './components/Leaderboard'
import RoundManager from './components/RoundManager'
import AddPlayerModal from './components/AddPlayerModal'
import LeaderboardTabs from './components/LeaderboardTabs'
import AdminPanel from './components/AdminPanel'
import { Sun, Moon, Menu, X } from 'lucide-react'
import './App.css'

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [showAddPlayer, setShowAddPlayer] = useState(false)
  const [showMobileMenu, setShowMobileMenu] = useState(false)
  const [showCreateLeaderboard, setShowCreateLeaderboard] = useState(false)
  const [newLeaderboardName, setNewLeaderboardName] = useState('')
  const mobileMenuRef = useRef(null)
  const leaderboard = useLeaderboard()
  const auth = useAuth()

  const activeLb = leaderboard.getActiveLeaderboard()
  const hasLeaderboards = leaderboard.leaderboards && leaderboard.leaderboards.length > 0

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target)) {
        setShowMobileMenu(false)
      }
    }

    if (showMobileMenu) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [showMobileMenu])

  const handleCreateLeaderboard = async () => {
    if (newLeaderboardName.trim()) {
      try {
        await leaderboard.addLeaderboard(newLeaderboardName.trim())
        setNewLeaderboardName('')
        setShowCreateLeaderboard(false)
      } catch (err) {
        console.error('Error creating leaderboard:', err)
      }
    }
  }

  const handleAddPlayer = async (name) => {
    try {
      if (!activeLb) {
        alert('Please create a leaderboard first')
        return
      }
      await leaderboard.addPlayer(name)
      setShowAddPlayer(false)
    } catch (err) {
      console.error('Error adding player:', err)
      alert('Failed to add player: ' + err.message)
    }
  }

  if (leaderboard.loading) {
    return (
      <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
          <h2>Loading leaderboards...</h2>
        </div>
      </div>
    )
  }

  return (
    <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
      <header className="app-header">
        <div className="header-left">
          <h1>🏆 Leaderboard</h1>
        </div>
        <div className="header-controls">
          <div className="desktop-admin">
            <AdminPanel auth={auth} />
          </div>
          <button
            className="theme-toggle"
            onClick={() => setIsDarkMode(!isDarkMode)}
            title={isDarkMode ? 'Light mode' : 'Dark mode'}
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            className="hamburger-menu"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            title={showMobileMenu ? 'Close menu' : 'Open menu'}
          >
            {showMobileMenu ? (
              <X size={24} />
            ) : (
              <>
                <span></span>
                <span></span>
                <span></span>
              </>
            )}
          </button>
        </div>
        {showMobileMenu && (
          <div className="mobile-menu" ref={mobileMenuRef}>
            <AdminPanel auth={auth} />
          </div>
        )}
      </header>

      {hasLeaderboards && <LeaderboardTabs leaderboard={leaderboard} auth={auth} />}

      <div className="main-content">
        {!hasLeaderboards ? (
          // Empty state - no leaderboards
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <h2>Welcome to Leaderboard! 🎉</h2>
            <p style={{ fontSize: '16px', marginTop: '20px', color: 'var(--current-text-muted)' }}>
              No leaderboards yet. Create one to get started.
            </p>
            {auth.isAdmin ? (
              <div style={{ marginTop: '30px' }}>
                <input
                  type="text"
                  placeholder="Leaderboard name"
                  value={newLeaderboardName}
                  onChange={(e) => setNewLeaderboardName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleCreateLeaderboard()}
                  style={{ padding: '10px', borderRadius: '6px', border: '1px solid #ccc', marginRight: '10px' }}
                />
                <button
                  className="btn btn-primary"
                  onClick={handleCreateLeaderboard}
                  style={{ marginTop: '10px' }}
                >
                  Create Leaderboard
                </button>
              </div>
            ) : (
              <p style={{ marginTop: '20px', color: 'var(--current-text-muted)' }}>
                Login as admin to create a leaderboard
              </p>
            )}
          </div>
        ) : (
          // Normal view with leaderboards
          <>
            <div className="content-header">
              <h2>{activeLb?.name || 'Leaderboard'}</h2>
              {auth.canAddPlayer() && (
                <button
                  className="btn btn-primary"
                  onClick={() => setShowAddPlayer(true)}
                >
                  + Add Player
                </button>
              )}
              {!auth.isAdmin && leaderboard.leaderboards.length > 0 && (
                <div className="read-only-badge">👁️ Read-only</div>
              )}
            </div>

            <div className="layout">
              <div className="leaderboard-section">
                <Leaderboard leaderboard={leaderboard} auth={auth} />
              </div>
              <div className="manager-section">
                <RoundManager leaderboard={leaderboard} auth={auth} />
              </div>
            </div>
          </>
        )}
      </div>

      {showAddPlayer && (
        <AddPlayerModal
          onClose={() => setShowAddPlayer(false)}
          onAdd={handleAddPlayer}
        />
      )}
    </div>
  )
}

export default App
