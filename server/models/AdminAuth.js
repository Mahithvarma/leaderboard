import mongoose from 'mongoose'

const adminAuthSchema = new mongoose.Schema(
  {
    passwordHash: {
      type: String,
      required: true
    }
  },
  {
    timestamps: true
  }
)

export default mongoose.model('AdminAuth', adminAuthSchema)
