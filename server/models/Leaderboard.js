import mongoose from 'mongoose'

const leaderboardSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
)

leaderboardSchema.index({ name: 1 })

export default mongoose.model('Leaderboard', leaderboardSchema)
