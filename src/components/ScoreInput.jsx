import { useState, useEffect } from 'react'
import '../styles/score-input.css'

const ScoreInput = ({ player, round, currentScore, onUpdate, isReadOnly = false }) => {
  const [value, setValue] = useState(currentScore)

  useEffect(() => {
    setValue(currentScore)
  }, [currentScore])

  const handleChange = (e) => {
    const newValue = e.target.value === '' ? 0 : parseInt(e.target.value) || 0
    setValue(newValue)
    onUpdate(newValue)
  }

  return (
    <div className="score-input-row">
      <div className="player-mini" style={{ backgroundColor: player.color }}>
        {player.avatar}
      </div>
      <span className="player-name-mini">{player.name}</span>
      {isReadOnly ? (
        <div className="score-display-only">
          {value || '0'}
        </div>
      ) : (
        <input
          type="number"
          value={value || ''}
          onChange={handleChange}
          placeholder="0"
          className="score-input"
        />
      )}
    </div>
  )
}

export default ScoreInput
