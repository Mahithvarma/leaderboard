# START HERE - Leaderboard Backend

Welcome! Your complete Node.js/Express/MongoDB backend is ready.

## What You Have

A production-ready REST API with:
- 25 endpoints across 5 resources
- 5 MongoDB collections with validation
- Admin authentication
- Error handling
- CORS support
- Full CRUD operations

## Quick Start (2 minutes)

### 1. Install
```bash
cd server
npm install
```

### 2. Start MongoDB
```bash
mongod
```

### 3. Run Server
```bash
npm run dev
```

### 4. Test
```bash
curl http://localhost:5000/api/health
```

Done! Server is running on port 5000.

## Create Your First Leaderboard

```bash
curl -X POST http://localhost:5000/api/leaderboards \
  -H "Content-Type: application/json" \
  -H "x-admin-password: leaderboard123" \
  -d '{"name":"My Leaderboard"}'
```

## Read Next

1. **QUICKSTART.md** - Complete quick start guide
2. **BACKEND_READY.md** - Overview of what's included
3. **server/README.md** - Full backend documentation
4. **server/API_DOCUMENTATION.md** - All 25 endpoints with examples
5. **server/EXAMPLE_USAGE.md** - Real usage examples
6. **server/FRONTEND_INTEGRATION.md** - React integration

## File Structure

```
server/
├── models/              5 MongoDB models
├── controllers/         5 controllers with business logic
├── routes/              5 route files (25 endpoints)
├── middleware/          Auth & error handling
├── config/              Database configuration
├── utils/               Validation functions
├── index.js             Server entry point
├── package.json         Dependencies
├── .env                 Configuration
└── *.md                 Documentation
```

## API Endpoints (25 total)

**Leaderboards:** GET all, POST create, GET one, PUT update, DELETE, GET stats (6)
**Players:** GET list, POST add, GET one, PUT update, DELETE (5)
**Rounds:** GET list, POST create, GET one, PUT update, DELETE (5)
**Scores:** GET player, GET round, GET one, PUT update, DELETE (5)
**Admin:** POST login, GET verify, POST init (3)
**Health:** GET status (1)

## Configuration

File: `server/.env`

```
MONGODB_URI=mongodb://localhost:27017/leaderboard
PORT=5000
ADMIN_PASSWORD=leaderboard123
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

## Common Commands

```bash
# Start development server (auto-reload)
npm run dev

# Start production server
npm start

# Connect to MongoDB
mongosh

# View MongoDB database
use leaderboard
show collections
db.leaderboards.find()
```

## Documentation Files

**In server/ folder:**
- README.md - Complete documentation
- QUICKSTART.md - Fast setup guide
- API_DOCUMENTATION.md - Complete API reference
- EXAMPLE_USAGE.md - Code examples
- FRONTEND_INTEGRATION.md - React setup
- .env.example - Environment template

**In root folder:**
- BACKEND_READY.md - Overview
- BACKEND_SETUP_COMPLETE.md - What's included
- SERVER_INSTALLATION.md - Installation & setup
- START_BACKEND_HERE.md - This file

## Troubleshooting

**MongoDB not connecting?**
- Run `mongod` or check MONGODB_URI in .env

**Port 5000 in use?**
- Change PORT in .env or kill process on port 5000

**CORS errors?**
- Update CORS_ORIGIN in .env to your frontend URL

**Auth failed?**
- Check x-admin-password header = leaderboard123

See SERVER_INSTALLATION.md for more help.

## Next Steps

1. Run `npm run dev`
2. Test with curl or Postman
3. Read QUICKSTART.md for more examples
4. Review API_DOCUMENTATION.md for all endpoints
5. Set up React frontend (FRONTEND_INTEGRATION.md)
6. Customize for your needs
7. Deploy to production

## Technology

- **Node.js** runtime
- **Express.js** web framework
- **MongoDB** database
- **Mongoose** ORM
- **bcryptjs** password hashing
- **CORS** middleware

## Status

✓ Backend ready
✓ All endpoints working
✓ Database configured
✓ Documentation complete
✓ Production-ready

Start testing now with: `npm run dev`

---

For detailed info, see BACKEND_READY.md or server/README.md
