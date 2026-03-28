# Backend Setup Guide

## What's Inside

A complete Node.js/Express/MongoDB backend for the React Leaderboard app.

### Server Structure

```
server/
├── config/
│   └── database.js          # MongoDB connection
├── controllers/
│   ├── adminController.js   # Admin logic
│   ├── leaderboardController.js
│   ├── playerController.js
│   ├── roundController.js
│   └── scoreController.js
├── middleware/
│   ├── adminAuth.js         # Admin authentication
│   └── errorHandler.js      # Global error handling
├── models/
│   ├── Leaderboard.js       # MongoDB schema
│   ├── Player.js
│   ├── Round.js
│   ├── Score.js
│   ├── AdminAuth.js
│   └── index.js
├── routes/
│   ├── adminRoutes.js       # Admin endpoints
│   ├── leaderboardRoutes.js
│   ├── playerRoutes.js
│   ├── roundRoutes.js
│   └── scoreRoutes.js
├── utils/
│   └── validation.js        # Input validation
├── index.js                 # Main server file
├── package.json
├── .env.example
└── README.md
```

## Setup Steps

### 1. Create MongoDB Cluster

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster (free tier available)
3. Create a database user with username/password
4. Get the connection string (looks like):
   ```
   mongodb+srv://username:password@cluster.mongodb.net/leaderboard?retryWrites=true&w=majority
   ```

### 2. Install Server Dependencies

```bash
cd server
npm install
```

This installs:
- **express** - Web framework
- **mongoose** - MongoDB ODM
- **cors** - Cross-origin requests
- **bcryptjs** - Password hashing
- **dotenv** - Environment variables
- **nodemon** - Dev auto-reload

### 3. Configure Environment

```bash
cp .env.example .env
```

Edit `.env`:
```
MONGODB_URI=mongodb+srv://your-username:your-password@cluster.mongodb.net/leaderboard?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173,http://localhost:5174
```

### 4. Start Backend Server

```bash
npm run dev
```

Output:
```
✓ MongoDB Connected: cluster.mongodb.net
✓ Server running on http://localhost:5000
✓ API Base URL: http://localhost:5000/api
```

### 5. Initialize Admin Password

```bash
curl -X POST http://localhost:5000/api/admin/initialize \
  -H "Content-Type: application/json" \
  -d '{"password": "admin123"}'
```

Response:
```json
{
  "success": true,
  "message": "Admin password initialized successfully"
}
```

## API Usage

### Get All Leaderboards
```bash
curl http://localhost:5000/api/leaderboards
```

### Create Leaderboard (Admin)
```bash
curl -X POST http://localhost:5000/api/leaderboards \
  -H "Content-Type: application/json" \
  -H "x-admin-password: admin123" \
  -d '{"name": "My Tournament"}'
```

### Add Player (Admin)
```bash
curl -X POST http://localhost:5000/api/players/leaderboard/{leaderboardId} \
  -H "Content-Type: application/json" \
  -H "x-admin-password: admin123" \
  -d '{
    "name": "Alice",
    "avatar": "AL",
    "color": "#FF6B6B"
  }'
```

### Add Round (Admin)
```bash
curl -X POST http://localhost:5000/api/rounds/leaderboard/{leaderboardId} \
  -H "Content-Type: application/json" \
  -H "x-admin-password: admin123" \
  -d '{
    "name": "Round 1",
    "number": 1
  }'
```

### Update Score (Admin)
```bash
curl -X POST http://localhost:5000/api/scores \
  -H "Content-Type: application/json" \
  -H "x-admin-password: admin123" \
  -d '{
    "playerId": "{playerId}",
    "roundId": "{roundId}",
    "score": 100
  }'
```

## MongoDB Models

### Leaderboard
```json
{
  "_id": ObjectId,
  "name": "string",
  "description": "string",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Player
```json
{
  "_id": ObjectId,
  "leaderboardId": ObjectId,
  "name": "string",
  "avatar": "string",
  "color": "string",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Round
```json
{
  "_id": ObjectId,
  "leaderboardId": ObjectId,
  "name": "string",
  "number": "number",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### Score
```json
{
  "_id": ObjectId,
  "playerId": ObjectId,
  "roundId": ObjectId,
  "score": "number",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

### AdminAuth
```json
{
  "_id": ObjectId,
  "passwordHash": "string (bcrypt hashed)",
  "createdAt": "Date",
  "updatedAt": "Date"
}
```

## Troubleshooting

### MongoDB Connection Error
- Check MongoDB URI in `.env`
- Verify database user credentials
- Check if IP is whitelisted in MongoDB Atlas

### Port 5000 Already in Use
```bash
# Change PORT in .env to 5001
PORT=5001
```

### Admin Password Issues
- Check password is being sent in `x-admin-password` header
- Verify admin was initialized

## Next Steps

1. Backend is ready ✓
2. Update React frontend to use API (see `INTEGRATION_GUIDE.md`)
3. Test endpoints with Postman or curl
4. Deploy to production when ready

## Support

- Check `/logs` for error details
- Review `server/README.md` for API reference
- Check error responses for validation issues
