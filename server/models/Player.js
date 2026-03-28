import mongoose from 'mongoose'

const playerSchema = new mongoose.Schema(
  {
    leaderboardId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Leaderboard',
      required: true
    },
    name: {
      type: String,
      required: true,
      trim: true
    },
    avatar: {
      type: String,
      default: 'P'
    },
    color: {
      type: String,
      default: '#FF6B6B'
    }
  },
  {
    timestamps: true
  }
)

playerSchema.index({ leaderboardId: 1 })
playerSchema.index({ leaderboardId: 1, name: 1 })

export default mongoose.model('Player', playerSchema)
