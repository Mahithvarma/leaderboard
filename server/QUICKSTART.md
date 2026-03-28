# Quick Start Guide

Get the backend running in 5 minutes.

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas connection string)

## Installation

### 1. Navigate to server directory
```bash
cd server
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment
The `.env` file is already created with defaults:
```
MONGODB_URI=mongodb://localhost:27017/leaderboard
PORT=5000
ADMIN_PASSWORD=leaderboard123
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

To use MongoDB Atlas instead:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/leaderboard
```

### 4. Start MongoDB (if running locally)
```bash
# Windows
mongod

# macOS (with Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

## Start the Server

### Development (with auto-reload)
```bash
npm run dev
```

### Production
```bash
npm start
```

The server should output:
```
MongoDB Connected: localhost
Server running on port 5000
```

## Test the API

### Check health
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "Server is running"
}
```

### Verify admin access
```bash
curl http://localhost:5000/api/admin/verify \
  -H "x-admin-password: leaderboard123"
```

### Get all leaderboards
```bash
curl http://localhost:5000/api/leaderboards
```

## Create Your First Leaderboard

```bash
# 1. Create leaderboard
LEADERBOARD=$(curl -s -X POST http://localhost:5000/api/leaderboards \
  -H "Content-Type: application/json" \
  -H "x-admin-password: leaderboard123" \
  -d '{"name": "My Leaderboard"}' | jq -r '.data._id')

echo "Created leaderboard: $LEADERBOARD"

# 2. Add a player
PLAYER=$(curl -s -X POST http://localhost:5000/api/players/$LEADERBOARD \
  -H "Content-Type: application/json" \
  -H "x-admin-password: leaderboard123" \
  -d '{"name": "John"}' | jq -r '.data._id')

echo "Added player: $PLAYER"

# 3. Create a round
ROUND=$(curl -s -X POST http://localhost:5000/api/rounds/$LEADERBOARD \
  -H "Content-Type: application/json" \
  -H "x-admin-password: leaderboard123" \
  -d '{"name": "Week 1", "number": 1}' | jq -r '.data._id')

echo "Created round: $ROUND"

# 4. Add a score
curl -s -X PUT http://localhost:5000/api/scores/$PLAYER/round/$ROUND \
  -H "Content-Type: application/json" \
  -H "x-admin-password: leaderboard123" \
  -d '{"score": 95}' | jq

# 5. View the round scores
curl -s http://localhost:5000/api/scores/round/$ROUND | jq
```

## API Documentation

Comprehensive API documentation is available in `API_DOCUMENTATION.md`.

For usage examples and patterns, see `EXAMPLE_USAGE.md`.

## Development Workflow

### 1. Check MongoDB Connection
```bash
mongosh
use leaderboard
show collections
db.leaderboards.find()
```

### 2. View Server Logs
The development mode shows all requests with timestamps.

### 3. Test Endpoints
Use curl, Postman, or VS Code REST Client extension to test endpoints.

### 4. Debug Issues
- Check `.env` file for correct MongoDB URI
- Ensure MongoDB is running
- Verify admin password matches
- Check browser console for CORS errors

## Common Issues

### MongoDB Connection Failed
```
Error connecting to MongoDB: connect ECONNREFUSED 127.0.0.1:27017
```

**Solution:** Start MongoDB or update `MONGODB_URI` in `.env`

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```

**Solution:** Kill process on port 5000 or change PORT in `.env`

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:** Update `CORS_ORIGIN` in `.env` to match frontend URL

### Invalid Admin Password
```
Invalid admin password
```

**Solution:** Check `x-admin-password` header matches `ADMIN_PASSWORD` in `.env`

## Next Steps

1. Read full API documentation: `API_DOCUMENTATION.md`
2. Check usage examples: `EXAMPLE_USAGE.md`
3. Set up React frontend at `../src`
4. Configure CORS for production
5. Set strong `ADMIN_PASSWORD` in production

## Need Help?

- Check `README.md` for detailed documentation
- Review `EXAMPLE_USAGE.md` for code examples
- Inspect `API_DOCUMENTATION.md` for endpoint details
- Check MongoDB logs: `mongosh --logpath logs.txt`

## Production Checklist

- [ ] Change `ADMIN_PASSWORD` to strong password
- [ ] Set `NODE_ENV=production`
- [ ] Update `MONGODB_URI` to production database
- [ ] Set correct `CORS_ORIGIN` for frontend
- [ ] Enable MongoDB authentication
- [ ] Add environment-specific `.env.production`
- [ ] Set up monitoring and logging
- [ ] Configure backup strategy
- [ ] Test all endpoints
- [ ] Review error messages don't leak sensitive data

---

Happy developing!
