import mongoose from 'mongoose'

const scoreSchema = new mongoose.Schema(
  {
    playerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Player',
      required: true
    },
    roundId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Round',
      required: true
    },
    score: {
      type: Number,
      default: 0,
      set: (value) => {
        // Round to 1 decimal place
        return Math.round(value * 10) / 10
      }
    }
  },
  {
    timestamps: true
  }
)

scoreSchema.index({ playerId: 1 })
scoreSchema.index({ roundId: 1 })
scoreSchema.index({ playerId: 1, roundId: 1 }, { unique: true })

export default mongoose.model('Score', scoreSchema)
