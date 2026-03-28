import mongoose from 'mongoose'

const roundSchema = new mongoose.Schema(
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
    number: {
      type: Number,
      required: true
    }
  },
  {
    timestamps: true
  }
)

roundSchema.index({ leaderboardId: 1 })
roundSchema.index({ leaderboardId: 1, number: 1 })

export default mongoose.model('Round', roundSchema)
