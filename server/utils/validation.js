export const validateObjectId = (id) => {
  return /^[0-9a-fA-F]{24}$/.test(id)
}

export const validateLeaderboardData = (data) => {
  const errors = []
  
  if (!data.name || typeof data.name !== 'string' || data.name.trim() === '') {
    errors.push('Name is required and must be a non-empty string')
  }
  
  if (data.name && data.name.length > 100) {
    errors.push('Name must be less than 100 characters')
  }
  
  return errors
}

export const validatePlayerData = (data) => {
  const errors = []
  
  if (!data.name || typeof data.name !== 'string' || data.name.trim() === '') {
    errors.push('Player name is required and must be a non-empty string')
  }
  
  if (data.name && data.name.length > 50) {
    errors.push('Player name must be less than 50 characters')
  }
  
  return errors
}

export const validateRoundData = (data) => {
  const errors = []
  
  if (!data.name || typeof data.name !== 'string' || data.name.trim() === '') {
    errors.push('Round name is required and must be a non-empty string')
  }
  
  if (!Number.isInteger(data.number) || data.number < 1) {
    errors.push('Round number must be a positive integer')
  }
  
  return errors
}

export const validateScoreData = (data) => {
  const errors = []
  
  if (typeof data.score !== 'number' || data.score < 0) {
    errors.push('Score must be a non-negative number')
  }
  
  return errors
}

export const validatePasswordData = (data) => {
  const errors = []
  
  if (!data.password || typeof data.password !== 'string') {
    errors.push('Password is required and must be a string')
  }
  
  if (data.password && data.password.length < 4) {
    errors.push('Password must be at least 4 characters')
  }
  
  return errors
}
