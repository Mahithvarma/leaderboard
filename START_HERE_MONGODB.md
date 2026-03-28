# 🚀 MongoDB Backend Setup - START HERE

## ✅ Status: Backend Complete & Ready

Your leaderboard now has a complete backend with MongoDB support!

## What You Have

```
┌─────────────────────────────────────────────────┐
│         React Frontend (Mobile Ready)           │
│         (localhost:5173)                        │
│         ✓ Beautiful UI ✓ Admin Mode             │
└────────────────┬────────────────────────────────┘
                 │ HTTP/JSON
                 ↓
┌─────────────────────────────────────────────────┐
│      Express Backend (25 API Endpoints)         │
│      (localhost:5000)                           │
│      ✓ Admin Auth ✓ CRUD Operations             │
└────────────────┬────────────────────────────────┘
                 │ Mongoose ODM
                 ↓
┌─────────────────────────────────────────────────┐
│        MongoDB Database (Cloud)                 │
│        5 Collections (Leaderboards/Players/etc) │
│        ✓ Persistent ✓ Secure ✓ Scalable       │
└─────────────────────────────────────────────────┘
```

## 📋 Your Checklist

### Step 1: Create MongoDB Account (2 min)
- [ ] Go to https://www.mongodb.com/cloud/atlas
- [ ] Sign up (free)
- [ ] Create cluster
- [ ] Add database user
- [ ] Get connection string

### Step 2: Configure Backend (2 min)
- [ ] Navigate to `server/` folder
- [ ] Copy `.env.example` to `.env`
- [ ] Paste MongoDB connection string
- [ ] Set admin password

### Step 3: Start Backend (1 min)
```bash
cd server
npm install
npm run dev
```

### Step 4: Initialize Admin (1 min)
```bash
curl -X POST http://localhost:5000/api/admin/initialize \
  -H "Content-Type: application/json" \
  -d '{"password": "admin123"}'
```

### Step 5: Run Frontend (1 min)
```bash
npm run dev
# Open new terminal, keep server running
```

## 🎯 Quick Links

| Document | Purpose |
|----------|---------|
| **BACKEND_READY.md** | Overview of what's been created |
| **MONGODB_INTEGRATION_GUIDE.md** | Step-by-step setup guide |
| **server/README.md** | API reference & examples |
| **server/.env.example** | Configuration template |

## 📞 MongoDB Connection String Format

You'll get something like:
```
mongodb+srv://username:password@cluster-name.mongodb.net/leaderboard?retryWrites=true&w=majority
```

This goes in `server/.env` as `MONGODB_URI=...`

## 🧪 Quick Tests

After backend starts:

```bash
# Test 1: Server is running
curl http://localhost:5000/health

# Test 2: Get leaderboards (empty at first)
curl http://localhost:5000/api/leaderboards

# Test 3: Initialize admin
curl -X POST http://localhost:5000/api/admin/initialize \
  -H "Content-Type: application/json" \
  -d '{"password":"admin123"}'

# Test 4: Create leaderboard
curl -X POST http://localhost:5000/api/leaderboards \
  -H "Content-Type: application/json" \
  -H "x-admin-password: admin123" \
  -d '{"name":"My Tournament"}'
```

## 🔧 Folder Structure

```
Leaderboard/
├── src/                    ← React frontend
│   └── services/
│       └── api.js         ← API client (ready to use!)
├── server/                ← Express backend (NEW!)
│   ├── config/            ← Database config
│   ├── controllers/       ← API logic (5 files)
│   ├── models/            ← MongoDB schemas (5 files)
│   ├── routes/            ← API routes (5 files)
│   ├── middleware/        ← Auth & errors (2 files)
│   ├── utils/             ← Validation (1 file)
│   ├── index.js           ← Main server
│   ├── package.json       ← Dependencies
│   └── .env              ← Config (YOU CREATE THIS)
├── MONGODB_INTEGRATION_GUIDE.md
├── BACKEND_READY.md
└── ...
```

## ⚡ What Happens When You Start

1. **Frontend** connects to **Backend** (API calls instead of localStorage)
2. **Backend** connects to **MongoDB** (secure cloud database)
3. **All data** stored in MongoDB (not your computer)
4. **Admin password** protects modifications
5. **Multiple devices** can access same data

## 🎨 Frontend Unchanged

- Same beautiful UI
- Same mobile responsiveness
- Same admin features
- Same dark/light mode
- **Only difference:** Data now in MongoDB!

## 🔐 Security

- Admin operations require password (bcrypt hashed)
- API validates all input
- CORS prevents unauthorized access
- MongoDB user has limited permissions

## 📊 Data Flow Example

```
User enters score
        ↓
React sends POST /api/scores
        ↓
Express validates & processes
        ↓
MongoDB stores it
        ↓
React updates UI
        ↓
Everyone sees new score!
```

## ⏭️ After Initial Setup

Once running:
1. Open http://localhost:5173
2. Click "Admin" button
3. Login with password (default: admin123)
4. Everything works same as before, but data persists!

## 🆘 Troubleshooting

| Issue | Fix |
|-------|-----|
| Backend won't start | Check MongoDB URI in `.env` |
| Cannot login | Ensure admin was initialized |
| Data not saving | Check backend console for errors |
| CORS error | Verify frontend URL in `CORS_ORIGIN` |

## 📖 Full Guides

- Read **MONGODB_INTEGRATION_GUIDE.md** for detailed setup
- Read **BACKEND_READY.md** for architecture overview
- Read **server/README.md** for API details

## 🚦 Next Action

**→ Create MongoDB cluster and get connection string**
**→ Come back and follow the checklist above**
**→ Enjoy persistent, cloud-based leaderboards! 🎉**

---

**Questions?** All docs are in the repo. Everything is set up and ready to connect! 🚀
