import { useState } from 'react'
import { LogOut, LogIn } from 'lucide-react'
import '../styles/admin-panel.css'

const AdminPanel = ({ auth }) => {
  const [showLoginForm, setShowLoginForm] = useState(false)
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async () => {
    if (!password) {
      return
    }

    setLoading(true)
    const success = await auth.loginAsAdmin(password)
    setLoading(false)

    if (success) {
      setPassword('')
      setShowLoginForm(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleLogin()
    }
  }

  if (auth.isAdmin) {
    return (
      <div className="admin-panel">
        <div className="admin-badge">
          🔐 <span>Admin Mode</span>
        </div>
        <button className="btn-logout" onClick={() => auth.logout()}>
          <LogOut size={16} /> Logout
        </button>
      </div>
    )
  }

  if (showLoginForm) {
    return (
      <div className="login-form">
        <input
          type="password"
          placeholder="Enter admin password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          onKeyPress={handleKeyPress}
          autoFocus
          disabled={loading}
        />
        <button
          className="btn btn-primary"
          onClick={handleLogin}
          disabled={loading}
        >
          <LogIn size={16} /> {loading ? 'Logging in...' : 'Login'}
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => {
            setShowLoginForm(false)
            setPassword('')
          }}
          disabled={loading}
        >
          Cancel
        </button>
        {auth.error && <div className="error-message">{auth.error}</div>}
      </div>
    )
  }

  return (
    <button className="btn-admin-login" onClick={() => setShowLoginForm(true)}>
      <LogIn size={16} /> Admin
    </button>
  )
}

export default AdminPanel
