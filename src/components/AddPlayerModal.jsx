import { useState } from 'react'
import { motion } from 'framer-motion'
import { X } from 'lucide-react'
import '../styles/modal.css'

const AddPlayerModal = ({ onClose, onAdd }) => {
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!name.trim()) {
      setError('Please enter a player name')
      return
    }

    setLoading(true)
    setError('')

    try {
      console.log('Adding player:', name)
      await onAdd(name.trim())
      console.log('Player added successfully')
      setName('')
    } catch (err) {
      console.error('Error in handleSubmit:', err)
      setError(err.message || 'Failed to add player')
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      className="modal-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="modal"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h3>Add New Player</h3>
          <button
            className="modal-close"
            onClick={onClose}
            type="button"
            disabled={loading}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Player name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoFocus
            className="modal-input"
            disabled={loading}
          />

          {error && (
            <div style={{
              color: '#ef4444',
              fontSize: '14px',
              padding: '10px',
              background: 'rgba(239, 68, 68, 0.1)',
              borderRadius: '6px',
              marginBottom: '10px'
            }}>
              {error}
            </div>
          )}

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Adding...' : 'Add Player'}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  )
}

export default AddPlayerModal
