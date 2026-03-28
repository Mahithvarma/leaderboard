# API Usage Examples

This document provides real-world examples of how to use the Leaderboard API. All examples assume the server is running on `http://localhost:5000`.

## Table of Contents
1. [Quick Start](#quick-start)
2. [Complete Workflow](#complete-workflow)
3. [JavaScript/Node Examples](#javascriptnodejs-examples)
4. [React Integration](#react-integration)
5. [Batch Operations](#batch-operations)

---

## Quick Start

### 1. Check Server Health
```bash
curl http://localhost:5000/api/health
```

### 2. Verify Admin Access
```bash
curl http://localhost:5000/api/admin/verify \
  -H "x-admin-password: leaderboard123"
```

### 3. Get All Leaderboards
```bash
curl http://localhost:5000/api/leaderboards
```

---

## Complete Workflow

This example creates a full leaderboard from scratch:

### Step 1: Create a Leaderboard
```bash
curl -X POST http://localhost:5000/api/leaderboards \
  -H "Content-Type: application/json" \
  -H "x-admin-password: leaderboard123" \
  -d '{
    "name": "Q1 2024 Sales Challenge",
    "description": "First quarter sales leaderboard for all teams"
  }'
```

Response:
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Q1 2024 Sales Challenge",
    "description": "First quarter sales leaderboard for all teams",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

Save the `_id` as `LEADERBOARD_ID=507f1f77bcf86cd799439011`

### Step 2: Add Players
```bash
# Player 1: Alice
curl -X POST http://localhost:5000/api/players/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -H "x-admin-password: leaderboard123" \
  -d '{
    "name": "Alice Johnson",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice",
    "color": "#3B82F6"
  }'
```

Response:
```json
{
  "success": true,
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "leaderboardId": "507f1f77bcf86cd799439011",
    "name": "Alice Johnson",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Alice",
    "color": "#3B82F6",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

Save as `ALICE_ID=507f1f77bcf86cd799439012`

```bash
# Player 2: Bob
curl -X POST http://localhost:5000/api/players/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -H "x-admin-password: leaderboard123" \
  -d '{
    "name": "Bob Smith",
    "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Bob",
    "color": "#EF4444"
  }'
```

Save as `BOB_ID=507f1f77bcf86cd799439013`

### Step 3: Create Rounds
```bash
# Round 1
curl -X POST http://localhost:5000/api/rounds/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -H "x-admin-password: leaderboard123" \
  -d '{
    "name": "Week 1",
    "number": 1
  }'
```

Save as `ROUND_1_ID=507f1f77bcf86cd799439014`

```bash
# Round 2
curl -X POST http://localhost:5000/api/rounds/507f1f77bcf86cd799439011 \
  -H "Content-Type: application/json" \
  -H "x-admin-password: leaderboard123" \
  -d '{
    "name": "Week 2",
    "number": 2
  }'
```

Save as `ROUND_2_ID=507f1f77bcf86cd799439015`

### Step 4: Add Scores
```bash
# Alice's score for Week 1
curl -X PUT http://localhost:5000/api/scores/507f1f77bcf86cd799439012/round/507f1f77bcf86cd799439014 \
  -H "Content-Type: application/json" \
  -H "x-admin-password: leaderboard123" \
  -d '{
    "score": 95
  }'
```

```bash
# Bob's score for Week 1
curl -X PUT http://localhost:5000/api/scores/507f1f77bcf86cd799439013/round/507f1f77bcf86cd799439014 \
  -H "Content-Type: application/json" \
  -H "x-admin-password: leaderboard123" \
  -d '{
    "score": 87
  }'
```

```bash
# Alice's score for Week 2
curl -X PUT http://localhost:5000/api/scores/507f1f77bcf86cd799439012/round/507f1f77bcf86cd799439015 \
  -H "Content-Type: application/json" \
  -H "x-admin-password: leaderboard123" \
  -d '{
    "score": 92
  }'
```

### Step 5: View Leaderboard Data

Get all players:
```bash
curl http://localhost:5000/api/players/leaderboard/507f1f77bcf86cd799439011
```

Get all rounds:
```bash
curl http://localhost:5000/api/rounds/leaderboard/507f1f77bcf86cd799439011
```

Get scores for a specific round:
```bash
curl http://localhost:5000/api/scores/round/507f1f77bcf86cd799439014
```

Get leaderboard statistics:
```bash
curl http://localhost:5000/api/leaderboards/507f1f77bcf86cd799439011/stats
```

---

## JavaScript/Node.js Examples

### Using Fetch API

```javascript
const API_URL = 'http://localhost:5000/api';
const ADMIN_PASSWORD = 'leaderboard123';

// Helper function for authenticated requests
async function apiCall(endpoint, method = 'GET', body = null) {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
      'x-admin-password': ADMIN_PASSWORD,
    },
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const response = await fetch(`${API_URL}${endpoint}`, options);

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  return response.json();
}

// Create a leaderboard
async function createLeaderboard() {
  const result = await apiCall('/leaderboards', 'POST', {
    name: 'Q1 2024 Sales Challenge',
    description: 'First quarter sales leaderboard',
  });

  console.log('Leaderboard created:', result.data);
  return result.data;
}

// Add a player
async function addPlayer(leaderboardId, playerData) {
  const result = await apiCall(
    `/players/${leaderboardId}`,
    'POST',
    playerData
  );

  console.log('Player added:', result.data);
  return result.data;
}

// Update a score
async function updateScore(playerId, roundId, score) {
  const result = await apiCall(
    `/scores/${playerId}/round/${roundId}`,
    'PUT',
    { score }
  );

  console.log('Score updated:', result.data);
  return result.data;
}

// Get all leaderboards (no auth required)
async function getLeaderboards() {
  const response = await fetch(`${API_URL}/leaderboards`);
  const result = await response.json();
  return result.data;
}

// Example usage
(async () => {
  try {
    // Create leaderboard
    const leaderboard = await createLeaderboard();

    // Add players
    const alice = await addPlayer(leaderboard._id, {
      name: 'Alice Johnson',
      color: '#3B82F6',
    });

    const bob = await addPlayer(leaderboard._id, {
      name: 'Bob Smith',
      color: '#EF4444',
    });

    // Add round
    const roundResult = await apiCall(
      `/rounds/${leaderboard._id}`,
      'POST',
      { name: 'Week 1', number: 1 }
    );
    const round = roundResult.data;

    // Add scores
    await updateScore(alice._id, round._id, 95);
    await updateScore(bob._id, round._id, 87);

    // Get stats
    const stats = await apiCall(`/leaderboards/${leaderboard._id}/stats`);
    console.log('Leaderboard stats:', stats.data);

  } catch (error) {
    console.error('Error:', error);
  }
})();
```

### Using Axios

```javascript
const axios = require('axios');

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
    'x-admin-password': 'leaderboard123',
  },
});

// Create leaderboard
api.post('/leaderboards', {
  name: 'Q1 2024 Sales Challenge',
  description: 'First quarter sales leaderboard',
})
  .then(res => console.log('Created:', res.data.data))
  .catch(err => console.error('Error:', err.response.data));

// Get all leaderboards
api.get('/leaderboards')
  .then(res => console.log('Leaderboards:', res.data.data))
  .catch(err => console.error('Error:', err.response.data));
```

---

## React Integration

### Example: React Hook for API Calls

```javascript
import { useState, useCallback } from 'react';

const useLeaderboardAPI = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_URL = 'http://localhost:5000/api';
  const ADMIN_PASSWORD = localStorage.getItem('adminPassword') || 'leaderboard123';

  const apiCall = useCallback(
    async (endpoint, method = 'GET', body = null) => {
      setLoading(true);
      setError(null);

      try {
        const options = {
          method,
          headers: {
            'Content-Type': 'application/json',
            'x-admin-password': ADMIN_PASSWORD,
          },
        };

        if (body) {
          options.body = JSON.stringify(body);
        }

        const response = await fetch(`${API_URL}${endpoint}`, options);

        if (!response.ok) {
          const data = await response.json();
          throw new Error(data.message || 'API Error');
        }

        const data = await response.json();
        return data;
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [ADMIN_PASSWORD]
  );

  return { apiCall, loading, error };
};

// Usage in component
function LeaderboardManager() {
  const { apiCall, loading, error } = useLeaderboardAPI();

  const createLeaderboard = async (name, description) => {
    try {
      const result = await apiCall('/leaderboards', 'POST', {
        name,
        description,
      });
      console.log('Created:', result.data);
    } catch (err) {
      console.error('Failed to create:', err);
    }
  };

  return (
    <div>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {loading && <p>Loading...</p>}
      <button onClick={() => createLeaderboard('My Leaderboard', 'Desc')}>
        Create Leaderboard
      </button>
    </div>
  );
}

export default LeaderboardManager;
```

---

## Batch Operations

### Add Multiple Players at Once

```bash
#!/bin/bash

LEADERBOARD_ID="507f1f77bcf86cd799439011"
ADMIN_PASSWORD="leaderboard123"

players=(
  "Alice Johnson:#3B82F6"
  "Bob Smith:#EF4444"
  "Carol White:#10B981"
  "David Brown:#F59E0B"
)

for player in "${players[@]}"; do
  IFS=':' read -r name color <<< "$player"

  curl -X POST "http://localhost:5000/api/players/$LEADERBOARD_ID" \
    -H "Content-Type: application/json" \
    -H "x-admin-password: $ADMIN_PASSWORD" \
    -d "{\"name\": \"$name\", \"color\": \"$color\"}"

  echo "Added $name"
done
```

### Update Multiple Scores

```javascript
async function updateMultipleScores(scores) {
  // scores = [{ playerId, roundId, score }, ...]

  const updates = scores.map(({ playerId, roundId, score }) =>
    apiCall(
      `/scores/${playerId}/round/${roundId}`,
      'PUT',
      { score }
    )
  );

  const results = await Promise.all(updates);
  console.log('Updated scores:', results);
  return results;
}

// Usage
updateMultipleScores([
  { playerId: 'id1', roundId: 'rid1', score: 95 },
  { playerId: 'id2', roundId: 'rid1', score: 87 },
  { playerId: 'id3', roundId: 'rid1', score: 92 },
]);
```

---

## Error Handling Examples

```javascript
// Handle different error types
async function createLeaderboardWithErrorHandling(name) {
  try {
    const result = await apiCall('/leaderboards', 'POST', { name });
    return result.data;
  } catch (error) {
    if (error.response?.status === 401) {
      console.error('Unauthorized: Check admin password');
    } else if (error.response?.status === 400) {
      console.error('Bad request:', error.response.data.errors);
    } else if (error.response?.status === 404) {
      console.error('Resource not found');
    } else {
      console.error('Unexpected error:', error.message);
    }
    throw error;
  }
}
```

---

## Rate Limiting Consideration

Currently, there's no rate limiting. If you add it, use exponential backoff:

```javascript
async function apiCallWithRetry(endpoint, method, body, maxRetries = 3) {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await apiCall(endpoint, method, body);
    } catch (error) {
      if (i === maxRetries - 1) throw error;

      // Exponential backoff: 1s, 2s, 4s
      const delay = Math.pow(2, i) * 1000;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }
}
```
