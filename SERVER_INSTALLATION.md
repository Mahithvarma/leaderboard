# Server Installation & Setup Guide

## Complete Backend for React Leaderboard App

This guide covers installing and running the Express/MongoDB backend for your React leaderboard application.

## System Requirements

- Node.js: v14 or higher
- npm: v6 or higher
- MongoDB: v4.4 or higher (local or MongoDB Atlas)
- RAM: 512MB minimum
- Disk: 1GB minimum

## Installation Steps

### Step 1: Install Dependencies

```bash
cd server
npm install
```

This will install all required packages:
- express (web framework)
- mongoose (MongoDB ODM)
- cors (cross-origin requests)
- dotenv (environment variables)
- bcryptjs (password hashing)
- express-async-errors (error handling)
- nodemon (development auto-reload)

### Step 2: Set Up Database

#### Option A: Local MongoDB

1. Install MongoDB Community Edition:
   - Windows: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/
   - macOS: brew install mongodb-community
   - Linux: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-ubuntu/

2. Start MongoDB:
   ```bash
   mongod
   ```

3. Verify connection:
   ```bash
   mongosh
   ```

#### Option B: MongoDB Atlas (Cloud)

1. Create account: https://www.mongodb.com/cloud/atlas

2. Create a cluster (free tier available)

3. Get connection string and update .env:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/leaderboard
   ```

### Step 3: Configure Environment

The .env file is pre-configured with development defaults:

```
MONGODB_URI=mongodb://localhost:27017/leaderboard
PORT=5000
ADMIN_PASSWORD=leaderboard123
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

For production, create .env.production with:
```
MONGODB_URI=your_production_mongodb_uri
PORT=5000
ADMIN_PASSWORD=your_secure_password
NODE_ENV=production
CORS_ORIGIN=your_frontend_url
```

### Step 4: Start the Server

#### Development Mode (with auto-reload)
```bash
npm run dev
```

#### Production Mode
```bash
npm start
```

Expected output:
```
MongoDB Connected: localhost
Server running on port 5000
GET /api/health
```

## Verification

### Test Server Health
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

### Verify Admin Access
```bash
curl -H "x-admin-password: leaderboard123" \
  http://localhost:5000/api/admin/verify
```

### Get All Leaderboards
```bash
curl http://localhost:5000/api/leaderboards
```

## Creating Your First Leaderboard

### Quick Test (Bash)

```bash
#!/bin/bash

API="http://localhost:5000/api"
ADMIN="leaderboard123"

# Create leaderboard
BOARD=$(curl -s -X POST "$API/leaderboards" \
  -H "Content-Type: application/json" \
  -H "x-admin-password: $ADMIN" \
  -d '{"name":"Test Leaderboard"}' | jq -r '.data._id')

echo "Created leaderboard: $BOARD"

# Add player
PLAYER=$(curl -s -X POST "$API/players/$BOARD" \
  -H "Content-Type: application/json" \
  -H "x-admin-password: $ADMIN" \
  -d '{"name":"John"}' | jq -r '.data._id')

echo "Added player: $PLAYER"

# Create round
ROUND=$(curl -s -X POST "$API/rounds/$BOARD" \
  -H "Content-Type: application/json" \
  -H "x-admin-password: $ADMIN" \
  -d '{"name":"Week 1","number":1}' | jq -r '.data._id')

echo "Created round: $ROUND"

# Add score
curl -s -X PUT "$API/scores/$PLAYER/round/$ROUND" \
  -H "Content-Type: application/json" \
  -H "x-admin-password: $ADMIN" \
  -d '{"score":95}' | jq
```

## Database Inspection

### Using Mongosh

```bash
# Connect to MongoDB
mongosh

# Select database
use leaderboard

# Show collections
show collections

# View documents
db.leaderboards.find()
db.players.find()
db.rounds.find()
db.scores.find()
```

## Troubleshooting

### MongoDB Connection Error
```
Error connecting to MongoDB: connect ECONNREFUSED 127.0.0.1:27017
```

Solution:
- Ensure MongoDB is running: mongod (local) or verify MongoDB Atlas cluster is active
- Check MONGODB_URI in .env is correct
- Verify firewall isn't blocking MongoDB port

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```

Solution:
- Kill process on port 5000 or change PORT in .env
- Windows: netstat -ano | findstr :5000
- macOS/Linux: lsof -ti:5000 | xargs kill -9

### CORS Error in Browser
```
Access to XMLHttpRequest blocked by CORS policy
```

Solution:
- Update CORS_ORIGIN in .env to match your frontend URL
- Default is http://localhost:3000

### Authentication Failed
```
Invalid admin password
```

Solution:
- Verify x-admin-password header matches ADMIN_PASSWORD in .env
- Default password is leaderboard123
- Check header spelling (exact case)

### Cannot Import Modules
```
Cannot find module 'express'
```

Solution:
- Run npm install again
- Delete node_modules folder and package-lock.json, then npm install
- Check Node.js version: node --version (should be v14+)

## Development Tips

### View Server Logs
Development mode logs all requests automatically.

### Hot Reload
The development server automatically restarts when files change (nodemon).

### Debug Mode
```bash
DEBUG=* npm run dev
```

### Test All Endpoints
Use the bash script in EXAMPLE_USAGE.md or Postman.

## Performance Optimization

### Database Indexes
Indexes are automatically created for optimal query performance.

### Query Optimization
- The API automatically populates related documents
- Responses are sorted for optimal display

## Security Best Practices

### Development
- Use simple password for testing
- Accept requests from localhost only

### Production
1. Strong Password: Change ADMIN_PASSWORD to 16+ character random string
2. HTTPS Only: Deploy with SSL/TLS certificate
3. Rate Limiting: Add rate limiter middleware
4. Input Validation: All inputs validated (already implemented)
5. CORS: Set specific CORS_ORIGIN, not *
6. Logging: Log all admin actions
7. Monitoring: Set up error tracking
8. Backups: Enable MongoDB automatic backups

## Deployment Options

### Heroku
```bash
heroku login
heroku create your-app-name
heroku config:set ADMIN_PASSWORD=your_secure_password
heroku config:set MONGODB_URI=your_mongodb_atlas_uri
git push heroku main
```

### AWS/Azure/DigitalOcean
Deploy the server folder to your VPS following standard Node.js deployment practices.

## Monitoring & Maintenance

### Check Server Status
```bash
curl http://localhost:5000/api/health
```

### Database Backup
```bash
mongodump --uri="mongodb://localhost:27017/leaderboard"
```

### Clear Database (Development Only)
```bash
mongosh
use leaderboard
db.leaderboards.deleteMany({})
db.players.deleteMany({})
db.rounds.deleteMany({})
db.scores.deleteMany({})
```

## Next Steps

1. Install dependencies: npm install
2. Start MongoDB
3. Run server: npm run dev
4. Test endpoints
5. Set up React frontend integration
6. Configure production environment
7. Deploy to production

## Documentation

- README.md - Full backend documentation
- QUICKSTART.md - Quick start (5 minutes)
- API_DOCUMENTATION.md - Complete API reference
- EXAMPLE_USAGE.md - Usage examples
- FRONTEND_INTEGRATION.md - React integration guide

## Support

For issues or questions, refer to the documentation files.

---

Installation complete! Your backend is ready to go.
