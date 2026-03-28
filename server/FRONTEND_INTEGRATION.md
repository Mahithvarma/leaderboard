# Frontend Integration Guide

This document explains how to integrate the React frontend with the Leaderboard backend.

## Configuration

### 1. Set Backend URL

In your React app, create an `.env` file or use environment variables:

```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ADMIN_PASSWORD=leaderboard123
```

Or for production:

```
REACT_APP_API_URL=https://api.yourdomain.com/api
REACT_APP_ADMIN_PASSWORD=your_secure_password
```

### 2. Update CORS Settings

In the backend `.env`:

```
CORS_ORIGIN=http://localhost:3000
```

For production:

```
CORS_ORIGIN=https://yourdomain.com
```

## API Service Layer

### Create an API Service

Create `src/services/api.js`:

```javascript
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';
const ADMIN_PASSWORD = process.env.REACT_APP_ADMIN_PASSWORD || 'leaderboard123';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add admin password to all requests
api.interceptors.request.use((config) => {
  config.headers['x-admin-password'] = ADMIN_PASSWORD;
  return config;
});

// Handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error('Admin authentication failed');
    }
    return Promise.reject(error);
  }
);

export default api;
```

## Leaderboard API Service

Create `src/services/leaderboardService.js`:

```javascript
import api from './api';

export const leaderboardService = {
  // Leaderboards
  getAll() {
    return api.get('/leaderboards');
  },

  getById(id) {
    return api.get(`/leaderboards/${id}`);
  },

  create(data) {
    return api.post('/leaderboards', data);
  },

  update(id, data) {
    return api.put(`/leaderboards/${id}`, data);
  },

  delete(id) {
    return api.delete(`/leaderboards/${id}`);
  },

  getStats(id) {
    return api.get(`/leaderboards/${id}/stats`);
  },

  // Players
  getPlayers(leaderboardId) {
    return api.get(`/players/leaderboard/${leaderboardId}`);
  },

  getPlayer(playerId) {
    return api.get(`/players/${playerId}`);
  },

  addPlayer(leaderboardId, data) {
    return api.post(`/players/${leaderboardId}`, data);
  },

  updatePlayer(playerId, data) {
    return api.put(`/players/${playerId}`, data);
  },

  removePlayer(playerId) {
    return api.delete(`/players/${playerId}`);
  },

  // Rounds
  getRounds(leaderboardId) {
    return api.get(`/rounds/leaderboard/${leaderboardId}`);
  },

  getRound(roundId) {
    return api.get(`/rounds/${roundId}`);
  },

  createRound(leaderboardId, data) {
    return api.post(`/rounds/${leaderboardId}`, data);
  },

  updateRound(roundId, data) {
    return api.put(`/rounds/${roundId}`, data);
  },

  deleteRound(roundId) {
    return api.delete(`/rounds/${roundId}`);
  },

  // Scores
  getPlayerScores(playerId) {
    return api.get(`/scores/player/${playerId}`);
  },

  getRoundScores(roundId) {
    return api.get(`/scores/round/${roundId}`);
  },

  getScore(playerId, roundId) {
    return api.get(`/scores/player/${playerId}/round/${roundId}`);
  },

  updateScore(playerId, roundId, score) {
    return api.put(`/scores/${playerId}/round/${roundId}`, { score });
  },

  deleteScore(playerId, roundId) {
    return api.delete(`/scores/${playerId}/round/${roundId}`);
  },
};
```

## React Hooks

### useLeaderboard Hook

Create `src/hooks/useLeaderboard.js`:

```javascript
import { useState, useEffect } from 'react';
import { leaderboardService } from '../services/leaderboardService';

export const useLeaderboard = (leaderboardId) => {
  const [leaderboard, setLeaderboard] = useState(null);
  const [players, setPlayers] = useState([]);
  const [rounds, setRounds] = useState([]);
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchLeaderboard = async () => {
    setLoading(true);
    try {
      const leaderboardRes = await leaderboardService.getById(leaderboardId);
      setLeaderboard(leaderboardRes.data.data);

      const playersRes = await leaderboardService.getPlayers(leaderboardId);
      setPlayers(playersRes.data.data);

      const roundsRes = await leaderboardService.getRounds(leaderboardId);
      setRounds(roundsRes.data.data);

      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (leaderboardId) {
      fetchLeaderboard();
    }
  }, [leaderboardId]);

  return { leaderboard, players, rounds, scores, loading, error, refetch: fetchLeaderboard };
};
```

### useScores Hook

```javascript
import { useState, useEffect } from 'react';
import { leaderboardService } from '../services/leaderboardService';

export const useScores = (roundId) => {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!roundId) return;

    const fetchScores = async () => {
      setLoading(true);
      try {
        const res = await leaderboardService.getRoundScores(roundId);
        setScores(res.data.data);
      } catch (err) {
        console.error('Error fetching scores:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchScores();
  }, [roundId]);

  return { scores, loading };
};
```

## Component Examples

### LeaderboardList Component

```javascript
import React, { useState, useEffect } from 'react';
import { leaderboardService } from '../services/leaderboardService';

export const LeaderboardList = () => {
  const [leaderboards, setLeaderboards] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchLeaderboards = async () => {
      setLoading(true);
      try {
        const res = await leaderboardService.getAll();
        setLeaderboards(res.data.data);
      } catch (err) {
        console.error('Error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboards();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="leaderboards">
      {leaderboards.map((lb) => (
        <div key={lb._id} className="leaderboard-card">
          <h3>{lb.name}</h3>
          <p>{lb.description}</p>
        </div>
      ))}
    </div>
  );
};
```

### ScoreBoard Component

```javascript
import React, { useState, useEffect } from 'react';
import { useScores } from '../hooks/useScores';
import { leaderboardService } from '../services/leaderboardService';

export const ScoreBoard = ({ roundId }) => {
  const { scores, loading } = useScores(roundId);
  const [updatingScore, setUpdatingScore] = useState(null);

  const handleScoreUpdate = async (playerId, newScore) => {
    setUpdatingScore(playerId);
    try {
      await leaderboardService.updateScore(playerId, roundId, newScore);
      // Refetch scores
    } catch (err) {
      console.error('Error updating score:', err);
    } finally {
      setUpdatingScore(null);
    }
  };

  if (loading) return <div>Loading scores...</div>;

  return (
    <table className="scoreboard">
      <thead>
        <tr>
          <th>Rank</th>
          <th>Player</th>
          <th>Score</th>
        </tr>
      </thead>
      <tbody>
        {scores.map((score, idx) => (
          <tr key={score._id}>
            <td>{idx + 1}</td>
            <td>{score.playerId?.name}</td>
            <td>
              <input
                type="number"
                value={score.score}
                onChange={(e) =>
                  handleScoreUpdate(score.playerId._id, parseInt(e.target.value))
                }
                disabled={updatingScore === score.playerId._id}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
```

## Error Handling

### Global Error Boundary

```javascript
import React from 'react';

export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error:', error, errorInfo);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="error">
          <h1>Something went wrong</h1>
          <p>{this.state.error.message}</p>
        </div>
      );
    }

    return this.props.children;
  }
}
```

### Toast Notifications

```javascript
import React, { useState } from 'react';
import { leaderboardService } from '../services/leaderboardService';

export const useNotification = () => {
  const [notification, setNotification] = useState(null);

  const showNotification = (message, type = 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  return { notification, showNotification };
};

export const Notification = ({ notification }) => {
  if (!notification) return null;

  return (
    <div className={`notification notification-${notification.type}`}>
      {notification.message}
    </div>
  );
};
```

## State Management (Context API)

### LeaderboardContext

```javascript
import React, { createContext, useState, useCallback } from 'react';
import { leaderboardService } from '../services/leaderboardService';

export const LeaderboardContext = createContext();

export const LeaderboardProvider = ({ children }) => {
  const [currentLeaderboard, setCurrentLeaderboard] = useState(null);
  const [players, setPlayers] = useState([]);
  const [rounds, setRounds] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadLeaderboard = useCallback(async (leaderboardId) => {
    setLoading(true);
    try {
      const [lbRes, playersRes, roundsRes] = await Promise.all([
        leaderboardService.getById(leaderboardId),
        leaderboardService.getPlayers(leaderboardId),
        leaderboardService.getRounds(leaderboardId),
      ]);

      setCurrentLeaderboard(lbRes.data.data);
      setPlayers(playersRes.data.data);
      setRounds(roundsRes.data.data);
    } catch (err) {
      console.error('Error loading leaderboard:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const value = {
    currentLeaderboard,
    players,
    rounds,
    loading,
    loadLeaderboard,
  };

  return (
    <LeaderboardContext.Provider value={value}>
      {children}
    </LeaderboardContext.Provider>
  );
};

export const useLeaderboardContext = () => {
  const context = React.useContext(LeaderboardContext);
  if (!context) {
    throw new Error('useLeaderboardContext must be used within LeaderboardProvider');
  }
  return context;
};
```

## Development vs Production

### Development (.env.development)
```
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ADMIN_PASSWORD=leaderboard123
```

### Production (.env.production)
```
REACT_APP_API_URL=https://api.yourdomain.com/api
REACT_APP_ADMIN_PASSWORD=your_secure_password_here
```

## Testing

### Example Tests with Jest/React Testing Library

```javascript
import { render, screen, waitFor } from '@testing-library/react';
import { LeaderboardList } from '../components/LeaderboardList';
import * as leaderboardService from '../services/leaderboardService';

jest.mock('../services/leaderboardService');

describe('LeaderboardList', () => {
  it('should render leaderboards', async () => {
    leaderboardService.getAll.mockResolvedValueOnce({
      data: {
        data: [
          { _id: '1', name: 'Test Leaderboard', description: 'Test' },
        ],
      },
    });

    render(<LeaderboardList />);

    await waitFor(() => {
      expect(screen.getByText('Test Leaderboard')).toBeInTheDocument();
    });
  });
});
```

## Performance Optimization

### Memoization

```javascript
import React, { useMemo, useCallback } from 'react';

const LeaderboardDisplay = ({ players, scores }) => {
  const sortedPlayers = useMemo(() => {
    return players.sort((a, b) => {
      const scoreA = scores.find((s) => s.playerId === a._id)?.score || 0;
      const scoreB = scores.find((s) => s.playerId === b._id)?.score || 0;
      return scoreB - scoreA;
    });
  }, [players, scores]);

  const handleUpdate = useCallback((playerId, score) => {
    // Handle update
  }, []);

  return (
    <div>
      {/* Render sortedPlayers */}
    </div>
  );
};

export default React.memo(LeaderboardDisplay);
```

## Deployment

### Backend Deployment (Heroku, Vercel, etc.)

1. Update `.env` with production MongoDB URI
2. Deploy the `server` directory
3. Set environment variables on hosting platform
4. Update React frontend REACT_APP_API_URL to point to deployed backend

### Frontend Deployment

1. Build: `npm run build`
2. Deploy the `build` directory
3. Ensure CORS settings match deployment domain

## Troubleshooting

### CORS Errors
- Check backend `.env` CORS_ORIGIN matches frontend URL
- Verify x-admin-password header is being sent

### 401 Unauthorized
- Verify ADMIN_PASSWORD in backend matches frontend config
- Check x-admin-password header is included in requests

### Connection Refused
- Ensure backend is running on correct port
- Verify REACT_APP_API_URL points to correct backend URL

### Data Not Updating
- Check browser network tab for failed requests
- Verify MongoDB is running and connected
- Review server logs for errors

---

For more information, see:
- Backend API Documentation: `API_DOCUMENTATION.md`
- Usage Examples: `EXAMPLE_USAGE.md`
- Backend README: `README.md`
