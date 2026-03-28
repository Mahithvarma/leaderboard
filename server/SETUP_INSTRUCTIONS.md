# 🚀 Backend Setup - Final Steps

## What Changed

✅ **Admin password now auto-initialized from ENV variable**
- No API call needed
- Happens automatically on first server start
- Same password used for all admin operations

## Setup Process (3 Steps)

### Step 1: Create `.env` File

```bash
cd server
cp .env.example .env
```

### Step 2: Add Your MongoDB URI to `.env`

Edit `server/.env`:

```
MONGODB_URI=mongodb+srv://your-username:your-password@cluster-name.mongodb.net/leaderboard?retryWrites=true&w=majority
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173,http://localhost:5174
ADMIN_PASSWORD=admin123
```

Replace:
- `your-username` → Your MongoDB user
- `your-password` → Your MongoDB password
- `cluster-name` → Your cluster name
- `admin123` → Your admin password (change if you want)

### Step 3: Start Backend

```bash
npm install
npm run dev
```

You'll see:
```
✓ MongoDB Connected: cluster.mongodb.net
✓ Admin password initialized from ENV
✓ Admin already exists
✓ Server running on http://localhost:5000
```

## Done!

Backend is ready. Frontend will automatically use this admin password for all operations.

**No manual initialization needed!** 🎉

---

## Admin Password Usage

The `ADMIN_PASSWORD` from `.env` is used for:
- ✅ Login
- ✅ Create leaderboards
- ✅ Add/remove players
- ✅ Create/delete rounds
- ✅ Enter/update scores
- ✅ Delete players/rounds/leaderboards

## In Frontend

When admin logs in with this password, they can:
- Add players
- Create rounds
- Enter scores
- Delete anything

Non-admins see read-only leaderboard.

## Environment Variables Explained

| Variable | Purpose | Example |
|----------|---------|---------|
| `MONGODB_URI` | Database connection | `mongodb+srv://...` |
| `PORT` | Server port | `5000` |
| `NODE_ENV` | Environment | `development` |
| `CORS_ORIGIN` | Frontend URLs | `http://localhost:5173` |
| `ADMIN_PASSWORD` | Admin password | `admin123` |

## Testing

After starting backend:

```bash
# Test login
curl -X POST http://localhost:5000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{"password": "admin123"}'

# Response:
# {"success":true,"message":"Login successful"}
```

Done! ✅
