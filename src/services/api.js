const API_BASE_URL = 'https://leaderboard-backend-9xor.onrender.com'

let adminPassword = null

export const setAdminPassword = (password) => {
  adminPassword = password
  console.log('✓ Admin password set for API calls')
}

export const clearAdminPassword = () => {
  adminPassword = null
  console.log('✓ Admin password cleared')
}

const apiCall = async (endpoint, options = {}) => {
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers
  }

  if (adminPassword && !options.skipAuth) {
    headers['x-admin-password'] = adminPassword
  }

  try {
    console.log(`📤 API: ${options.method || 'GET'} ${API_BASE_URL}${endpoint}`)

    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers
    })

    const data = await response.json()

    console.log(`📥 Response: ${response.status}`, data)

    if (!response.ok) {
      const errorMsg = data.message || `API Error: ${response.status}`
      console.error(`❌ ${errorMsg}`)
      throw new Error(errorMsg)
    }

    return data
  } catch (error) {
    console.error('❌ API Error:', error)
    throw error
  }
}

export const adminAPI = {
  initialize: (password) =>
    apiCall('/admin/initialize', {
      method: 'POST',
      body: JSON.stringify({ password }),
      skipAuth: true
    }),

  login: (password) =>
    apiCall('/admin/login', {
      method: 'POST',
      body: JSON.stringify({ password }),
      skipAuth: true
    }),

  verify: () =>
    apiCall('/admin/verify', { skipAuth: true })
}

export const leaderboardAPI = {
  getAll: () =>
    apiCall('/leaderboards'),

  create: (data) =>
    apiCall('/leaderboards', {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  get: (id) =>
    apiCall(`/leaderboards/${id}`),

  update: (id, data) =>
    apiCall(`/leaderboards/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),

  delete: (id) =>
    apiCall(`/leaderboards/${id}`, {
      method: 'DELETE'
    }),

  getStats: (id) =>
    apiCall(`/leaderboards/${id}/stats`)
}

export const playerAPI = {
  getByLeaderboard: (leaderboardId) =>
    apiCall(`/players/leaderboard/${leaderboardId}`),

  create: (leaderboardId, data) =>
    apiCall(`/players/leaderboard/${leaderboardId}`, {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  get: (id) =>
    apiCall(`/players/${id}`),

  update: (id, data) =>
    apiCall(`/players/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),

  delete: (id) =>
    apiCall(`/players/${id}`, {
      method: 'DELETE'
    })
}

export const roundAPI = {
  getByLeaderboard: (leaderboardId) =>
    apiCall(`/rounds/leaderboard/${leaderboardId}`),

  create: (leaderboardId, data) =>
    apiCall(`/rounds/leaderboard/${leaderboardId}`, {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  get: (id) =>
    apiCall(`/rounds/${id}`),

  update: (id, data) =>
    apiCall(`/rounds/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),

  delete: (id) =>
    apiCall(`/rounds/${id}`, {
      method: 'DELETE'
    })
}

export const scoreAPI = {
  getByPlayer: (playerId) =>
    apiCall(`/scores/player/${playerId}`),

  getByRound: (roundId) =>
    apiCall(`/scores/round/${roundId}`),

  get: (id) =>
    apiCall(`/scores/${id}`),

  createOrUpdate: (data) =>
    apiCall('/scores', {
      method: 'POST',
      body: JSON.stringify(data)
    }),

  update: (id, data) =>
    apiCall(`/scores/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data)
    }),

  delete: (id) =>
    apiCall(`/scores/${id}`, {
      method: 'DELETE'
    })
}
