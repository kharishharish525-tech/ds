import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  age: {
    type: Number,
    min: 0
  },
  role: {
    type: String,
    enum: ['student','faculty'],
    default: 'student'
  }
}, { timestamps: true })

const User = mongoose.models.User || mongoose.model('User', userSchema)

export default User