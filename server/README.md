# 🏆 Leaderboard Backend API

Express.js + MongoDB API for the React Leaderboard application.

## Quick Start

### 1. Install Dependencies
```bash
cd server
npm install
```

### 2. Set Up Environment
```bash
cp .env.example .env
```

Update `.env` with your MongoDB URL:
```
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/leaderboard?retryWrites=true&w=majority
PORT=5000
```

### 3. Start Development Server
```bash
npm run dev
```

Server will run on `http://localhost:5000`

## API Endpoints

### Health Check
- `GET /health` - Server status

### Admin
- `POST /api/admin/initialize` - Initialize admin password (first time only)
- `POST /api/admin/login` - Login and get token
- `GET /api/admin/verify` - Verify admin setup status

### Leaderboards
- `GET /api/leaderboards` - Get all leaderboards
- `POST /api/leaderboards` - Create leaderboard (admin only)
- `GET /api/leaderboards/:id` - Get specific leaderboard
- `PUT /api/leaderboards/:id` - Update leaderboard (admin only)
- `DELETE /api/leaderboards/:id` - Delete leaderboard (admin only)
- `GET /api/leaderboards/:id/stats` - Get leaderboard statistics

### Players
- `GET /api/players/leaderboard/:leaderboardId` - Get players in leaderboard
- `POST /api/players/leaderboard/:leaderboardId` - Add player (admin only)
- `GET /api/players/:id` - Get specific player
- `PUT /api/players/:id` - Update player (admin only)
- `DELETE /api/players/:id` - Delete player (admin only)

### Rounds
- `GET /api/rounds/leaderboard/:leaderboardId` - Get rounds
- `POST /api/rounds/leaderboard/:leaderboardId` - Create round (admin only)
- `GET /api/rounds/:id` - Get specific round
- `PUT /api/rounds/:id` - Update round (admin only)
- `DELETE /api/rounds/:id` - Delete round (admin only)

### Scores
- `GET /api/scores/player/:playerId` - Get player's scores
- `GET /api/scores/round/:roundId` - Get round's scores
- `POST /api/scores` - Create/update score (admin only)
- `GET /api/scores/:id` - Get specific score
- `PUT /api/scores/:id` - Update score (admin only)
- `DELETE /api/scores/:id` - Delete score (admin only)

## Admin Authentication

All admin-only endpoints require the password in the header:
```
x-admin-password: your_admin_password
```

## Example Requests

### Initialize Admin
```bash
curl -X POST http://localhost:5000/api/admin/initialize \
  -H "Content-Type: application/json" \
  -d '{"password": "admin123"}'
```

### Create Leaderboard
```bash
curl -X POST http://localhost:5000/api/leaderboards \
  -H "Content-Type: application/json" \
  -H "x-admin-password: admin123" \
  -d '{"name": "Tournament 2024"}'
```

## MongoDB Collections

- **Leaderboards** - Tournament/competition data
- **Players** - Player information with colors and avatars
- **Rounds** - Competition rounds
- **Scores** - Player scores for each round
- **AdminAuth** - Admin password hash (bcrypt)

## Error Handling

All endpoints return consistent JSON responses:
```json
{
  "success": true|false,
  "data": {...} or null,
  "message": "error message if applicable"
}
```

HTTP Status Codes:
- 200 - Success
- 201 - Created
- 400 - Bad request/validation error
- 401 - Unauthorized
- 404 - Not found
- 500 - Server error
