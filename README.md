# 🏆 Leaderboard App

A beautiful, animated React leaderboard for tracking player scores across multiple rounds, with **admin-only access control**.

## Features

✨ **Core Features**
- Create multiple leaderboards (organize by tournament, event, etc.)
- Add/remove players with custom names and auto-generated avatars
- Track scores across multiple rounds
- **Auto-sorted rankings** (descending by total score)
- Animated rank transitions and visual effects

🔐 **Admin Access Control**
- **Admin Mode**: Login with admin password to modify leaderboards
- **Read-Only for Others**: Non-admin users see rankings only (no buttons, no input fields)
- **Confirmation Dialogs**: Delete confirmations prevent accidental data loss
- **Delete Rounds**: Admin can delete specific rounds with one-click confirmation
- **Admin Badge**: Visual indicator when in admin mode

🎨 **UI/UX Polish**
- Beautiful gradient header and color themes
- Rank badges (Gold/Silver/Bronze) for top 3
- Dark/Light mode toggle
- Smooth animations with Framer Motion
- Responsive design (mobile-friendly)
- Player color-coding for quick visual identification

💾 **Data Persistence**
- All data stored in browser localStorage
- Persists across page refreshes
- Admin authentication stored locally

## Getting Started

### Install Dependencies
```bash
npm install
```

### Start Dev Server
```bash
npm run dev
```

The app will open at `http://localhost:5173`

### Build for Production
```bash
npm run build
```

Output will be in the `dist/` folder.

## How to Use

### For Regular Users (Read-Only)
1. Open the app in your browser
2. View live leaderboards sorted by score
3. No modifications allowed (all buttons are hidden)

### For Admin Users
1. **Login**: Click the "Admin" button in the header
2. **Enter Password**: Default password is `admin123`
3. Once logged in:
   - **Create Leaderboards** - Click the `+` icon to add new tournaments
   - **Add Players** - Click "+ Add Player" and enter names
   - **Add Rounds** - Click "Add Round" in the right panel
   - **Enter Scores** - Expand a round and input each player's score (scores auto-update rankings)
   - **Delete Rounds** - Click the trash icon next to a round name (requires confirmation)
   - **Remove Players** - Click the trash icon next to a player (requires confirmation)
4. **Logout**: Click the "Logout" button when done

## Admin Features

- **Password Protected**: Only admins with the correct password can modify data
- **One-Time Setup**: Password is saved on first login to that device
- **Confirmation Dialogs**: All deletions require confirmation to prevent accidents
- **Live Updates**: Rankings update instantly as scores are entered
- **Role Indicators**: "👁️ Read-only" badge shows non-admins their mode

## Technologies

- **React 18** - UI framework
- **Vite** - Build tool & dev server
- **Framer Motion** - Animations
- **Lucide React** - Icons
- **CSS3** - Styling with CSS variables & gradients

## Customization

### Change Colors
Edit `:root` variables in `src/index.css`:
```css
--primary: #6366f1;
--secondary: #ec4899;
--accent: #14b8a6;
```

### Add Features
- Round history view (scores per player per round)
- Export leaderboard data (CSV, JSON)
- Player statistics (avg score, best round)
- Confetti animation on rank 1 finish
- Sound effects for rank changes

---

Built with ❤️ for competitive fun!
