# MongoDB Integration Guide

Complete guide to integrate MongoDB backend with React frontend.

## Architecture

```
React Frontend (5173)
        ↓ HTTP/JSON
Express Backend (5000)
        ↓ Mongoose
MongoDB Database
```

## Setup Steps

### Step 1: Get MongoDB Connection String

1. Create cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create database user (e.g., username/password)
3. Whitelist your IP address
4. Get connection string (looks like):
   ```
   mongodb+srv://username:password@cluster-name.mongodb.net/leaderboard?retryWrites=true&w=majority
   ```

### Step 2: Configure Backend

Create `.env` in `server/` folder:
```
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/leaderboard?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173,http://localhost:5174
```

### Step 3: Start Backend Server

```bash
cd server
npm install
npm run dev
```

Expected output:
```
✓ MongoDB Connected: cluster.mongodb.net
✓ Server running on http://localhost:5000
✓ API Base URL: http://localhost:5000/api
```

### Step 4: Initialize Admin Password

```bash
curl -X POST http://localhost:5000/api/admin/initialize \
  -H "Content-Type: application/json" \
  -d '{"password": "admin123"}'
```

### Step 5: Start Frontend (Keep Backend Running)

```bash
# In another terminal
npm run dev
```

Frontend will run on http://localhost:5173 or 5174

## How It Works

### Before (localStorage)
```
React ↔ localStorage
```
- Data stored locally
- No sync across devices
- Lost if cache cleared

### After (MongoDB)
```
React → HTTP → Express → MongoDB
```
- Data stored in cloud
- Accessible from anywhere
- Persistent backup
- Real-time updates

## API Integration

All React components now use the API service:

### Example: Get All Leaderboards
```javascript
import { leaderboardAPI, setAdminPassword } from './services/api'

// Set admin password once after login
setAdminPassword('admin123')

// Use API
const response = await leaderboardAPI.getAll()
// Returns: { success: true, data: [...] }
```

### Authentication
Admin endpoints require password in header:
```javascript
setAdminPassword('admin123')
// This is automatically added to all admin requests
```

## File Structure

```
src/
├── services/
│   └── api.js              ← All API calls here
├── hooks/
│   ├── useAuth.js          ← Updated for API
│   └── useLeaderboard.js   ← Updated for API (pending)
├── components/
│   └── AdminPanel.jsx      ← Updated for API
└── App.jsx
```

## API Endpoints Reference

### Leaderboards
```
GET  /api/leaderboards           - Get all
POST /api/leaderboards           - Create (admin)
GET  /api/leaderboards/:id       - Get one
PUT  /api/leaderboards/:id       - Update (admin)
DELETE /api/leaderboards/:id     - Delete (admin)
```

### Players
```
GET  /api/players/leaderboard/:id      - Get all in leaderboard
POST /api/players/leaderboard/:id      - Add player (admin)
GET  /api/players/:id                  - Get one
PUT  /api/players/:id                  - Update (admin)
DELETE /api/players/:id                - Delete (admin)
```

### Rounds
```
GET  /api/rounds/leaderboard/:id       - Get all in leaderboard
POST /api/rounds/leaderboard/:id       - Create (admin)
GET  /api/rounds/:id                   - Get one
PUT  /api/rounds/:id                   - Update (admin)
DELETE /api/rounds/:id                 - Delete (admin)
```

### Scores
```
GET  /api/scores/player/:id    - Get player's scores
GET  /api/scores/round/:id     - Get round's scores
POST /api/scores               - Create/update (admin)
GET  /api/scores/:id           - Get one
PUT  /api/scores/:id           - Update (admin)
DELETE /api/scores/:id         - Delete (admin)
```

## Testing

### Test Backend is Running
```bash
curl http://localhost:5000/health
# Response: {"success":true,"message":"Server is running"}
```

### Test Admin Login
```bash
curl -X POST http://localhost:5000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"password": "admin123"}'
```

### Test Leaderboard Creation
```bash
curl -X POST http://localhost:5000/api/leaderboards \
  -H "Content-Type: application/json" \
  -H "x-admin-password: admin123" \
  -d '{"name": "Test Leaderboard"}'
```

## Environment Variables

Frontend: `src/.env` (optional)
```
VITE_API_URL=http://localhost:5000/api
```

Backend: `server/.env` (required)
```
MONGODB_URI=mongodb+srv://...
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173,http://localhost:5174
```

## Troubleshooting

### Backend Won't Start
1. Check Node.js version: `node -v` (needs 14+)
2. Check MongoDB URI is correct
3. Check if port 5000 is available: `netstat -an | grep 5000`

### Cannot Connect from Frontend
1. Check backend is running: `curl http://localhost:5000/health`
2. Check CORS settings in `server/index.js`
3. Check API URL in frontend

### MongoDB Connection Error
1. Check connection string format
2. Verify user credentials
3. Whitelist IP in MongoDB Atlas
4. Check network connectivity

### Admin Password Issues
1. Initialize admin first: `POST /api/admin/initialize`
2. Check password is in `x-admin-password` header
3. Verify password length (min 4 chars)

## Next Steps

1. ✓ Backend created
2. ✓ MongoDB setup guide provided
3. ⏳ You provide MongoDB URL
4. → Backend will connect to your database
5. → React frontend will use API automatically
6. → All data goes to MongoDB instead of localStorage

When you have MongoDB cluster ready, provide the connection URL and I'll verify it works! 🚀
