# Leaderboard API Documentation

## Overview
This is a complete REST API for managing leaderboards with players, rounds, and scores. The API uses MongoDB for storage and Express.js for the server.

## Base URL
```
http://localhost:5000/api
```

## Authentication
Most endpoints require admin authentication via the `x-admin-password` header:
```
x-admin-password: your_admin_password
```

## Error Responses
All error responses follow this format:
```json
{
  "success": false,
  "message": "Error message",
  "errors": ["Optional", "error", "details"]
}
```

---

## LEADERBOARDS

### Get All Leaderboards
```
GET /leaderboards
```
**Response (200):**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Q1 Sales Competition",
      "description": "First quarter sales leaderboard",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Get Leaderboard by ID
```
GET /leaderboards/:id
```
**Response (200):** Single leaderboard object

### Create Leaderboard
```
POST /leaderboards
Headers: x-admin-password
Body:
{
  "name": "Q1 Sales Competition",
  "description": "First quarter sales leaderboard"
}
```
**Response (201):** Created leaderboard object

### Update Leaderboard
```
PUT /leaderboards/:id
Headers: x-admin-password
Body:
{
  "name": "Q2 Sales Competition",
  "description": "Updated description"
}
```
**Response (200):** Updated leaderboard object

### Delete Leaderboard
```
DELETE /leaderboards/:id
Headers: x-admin-password
```
**Response (200):**
```json
{
  "success": true,
  "message": "Leaderboard deleted successfully"
}
```

### Get Leaderboard Stats
```
GET /leaderboards/:id/stats
```
**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "507f1f77bcf86cd799439011",
    "playerCount": 10,
    "roundCount": 5,
    "scoreCount": 50
  }
}
```

---

## PLAYERS

### Get Players by Leaderboard
```
GET /players/leaderboard/:leaderboardId
```
**Response (200):**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "leaderboardId": "507f1f77bcf86cd799439011",
      "name": "John Doe",
      "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
      "color": "#3B82F6",
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Get Player by ID
```
GET /players/:playerId
```
**Response (200):** Single player object

### Add Player to Leaderboard
```
POST /players/:leaderboardId
Headers: x-admin-password
Body:
{
  "name": "John Doe",
  "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
  "color": "#3B82F6"
}
```
**Response (201):** Created player object

### Update Player
```
PUT /players/:playerId
Headers: x-admin-password
Body:
{
  "name": "Jane Doe",
  "avatar": "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane",
  "color": "#EF4444"
}
```
**Response (200):** Updated player object

### Remove Player
```
DELETE /players/:playerId
Headers: x-admin-password
```
**Response (200):**
```json
{
  "success": true,
  "message": "Player removed successfully"
}
```

---

## ROUNDS

### Get Rounds by Leaderboard
```
GET /rounds/leaderboard/:leaderboardId
```
**Response (200):**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439013",
      "leaderboardId": "507f1f77bcf86cd799439011",
      "name": "Week 1",
      "number": 1,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Get Round by ID
```
GET /rounds/:roundId
```
**Response (200):** Single round object

### Create Round
```
POST /rounds/:leaderboardId
Headers: x-admin-password
Body:
{
  "name": "Week 1",
  "number": 1
}
```
**Response (201):** Created round object

### Update Round
```
PUT /rounds/:roundId
Headers: x-admin-password
Body:
{
  "name": "Week 1 - Updated",
  "number": 1
}
```
**Response (200):** Updated round object

### Delete Round
```
DELETE /rounds/:roundId
Headers: x-admin-password
```
**Response (200):**
```json
{
  "success": true,
  "message": "Round deleted successfully"
}
```

---

## SCORES

### Get Scores by Player
```
GET /scores/player/:playerId
```
**Response (200):**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439014",
      "playerId": "507f1f77bcf86cd799439012",
      "roundId": {
        "_id": "507f1f77bcf86cd799439013",
        "name": "Week 1",
        "number": 1
      },
      "score": 95,
      "createdAt": "2024-01-15T10:30:00Z",
      "updatedAt": "2024-01-15T10:30:00Z"
    }
  ]
}
```

### Get Scores by Round
```
GET /scores/round/:roundId
```
**Response (200):** Array of scores sorted by highest score first

### Get Score by Player and Round
```
GET /scores/player/:playerId/round/:roundId
```
**Response (200):** Single score object

### Update or Create Score
```
PUT /scores/:playerId/round/:roundId
Headers: x-admin-password
Body:
{
  "score": 95
}
```
**Response (200):** Updated or created score object

### Delete Score
```
DELETE /scores/:playerId/round/:roundId
Headers: x-admin-password
```
**Response (200):**
```json
{
  "success": true,
  "message": "Score deleted successfully"
}
```

---

## ADMIN

### Admin Login
```
POST /admin/login
Body:
{
  "password": "your_admin_password"
}
```
**Response (200):**
```json
{
  "success": true,
  "message": "Admin login successful",
  "token": "eW91cl9hZG1pbl9wYXNzd29yZA=="
}
```

### Verify Admin
```
GET /admin/verify
Headers: x-admin-password
```
**Response (200):**
```json
{
  "success": true,
  "message": "Admin verified"
}
```

### Initialize Admin
```
POST /admin/init
Body:
{
  "password": "your_new_admin_password"
}
```
**Response (201):**
```json
{
  "success": true,
  "message": "Admin initialized successfully"
}
```

---

## HEALTH CHECK

### Health Status
```
GET /health
```
**Response (200):**
```json
{
  "success": true,
  "message": "Server is running"
}
```

---

## Usage Examples

### Create a Complete Leaderboard Setup

```bash
# 1. Create a leaderboard
curl -X POST http://localhost:5000/api/leaderboards \
  -H "Content-Type: application/json" \
  -H "x-admin-password: leaderboard123" \
  -d '{"name": "Q1 Competition", "description": "First quarter"}'

# Store the leaderboard ID from response as LEADERBOARD_ID

# 2. Add players
curl -X POST http://localhost:5000/api/players/LEADERBOARD_ID \
  -H "Content-Type: application/json" \
  -H "x-admin-password: leaderboard123" \
  -d '{"name": "John", "color": "#3B82F6"}'

# Store the player ID as PLAYER_ID

# 3. Create rounds
curl -X POST http://localhost:5000/api/rounds/LEADERBOARD_ID \
  -H "Content-Type: application/json" \
  -H "x-admin-password: leaderboard123" \
  -d '{"name": "Week 1", "number": 1}'

# Store the round ID as ROUND_ID

# 4. Add scores
curl -X PUT http://localhost:5000/api/scores/PLAYER_ID/round/ROUND_ID \
  -H "Content-Type: application/json" \
  -H "x-admin-password: leaderboard123" \
  -d '{"score": 95}'

# 5. Get leaderboard stats
curl http://localhost:5000/api/leaderboards/LEADERBOARD_ID/stats
```

---

## HTTP Status Codes

- **200** - OK
- **201** - Created
- **400** - Bad Request (validation error)
- **401** - Unauthorized (invalid admin password)
- **404** - Not Found
- **500** - Internal Server Error

---

## Validation Rules

### Leaderboard
- `name`: Required, 1-100 characters
- `description`: Optional, max 500 characters

### Player
- `name`: Required, 1-50 characters
- `color`: Valid hex color format (#XXXXXX)
- `avatar`: Valid URL

### Round
- `name`: Required, 1-100 characters
- `number`: Required, minimum 1

### Score
- `score`: Required, minimum 0

---

## Database Indexes

Indexes are automatically created for optimal query performance:
- Leaderboards: Created at timestamp
- Players: By leaderboardId
- Rounds: By leaderboardId and unique (leaderboardId, number)
- Scores: Unique (playerId, roundId), by playerId, by roundId
