import { motion } from 'framer-motion'
import { AlertTriangle, X } from 'lucide-react'
import '../styles/confirm-dialog.css'

const ConfirmDialog = ({ isOpen, title, message, onConfirm, onCancel, isDangerous = false }) => {
  if (!isOpen) return null

  return (
    <motion.div
      className="confirm-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onCancel}
    >
      <motion.div
        className={`confirm-dialog ${isDangerous ? 'dangerous' : ''}`}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {isDangerous && (
          <div className="confirm-icon">
            <AlertTriangle size={24} />
          </div>
        )}

        <h3>{title}</h3>
        <p>{message}</p>

        <div className="confirm-actions">
          <button className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button
            className={`btn ${isDangerous ? 'btn-danger' : 'btn-primary'}`}
            onClick={() => {
              onConfirm()
              onCancel()
            }}
          >
            {isDangerous ? 'Delete' : 'Confirm'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default ConfirmDialog
