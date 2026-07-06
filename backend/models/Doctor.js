import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    username: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    designation: { type: String, default: 'Consultant Dermatologist' },
    specializations: [{ type: String }],
    phone: String,
    email: String,
    active: { type: Boolean, default: true },
    role: { type: String, enum: ['doctor'], default: 'doctor' },
  },
  { timestamps: true }
)

doctorSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next()
  const salt = await bcrypt.genSalt(10)
  this.password = await bcrypt.hash(this.password, salt)
  next()
})

doctorSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password)
}

export default mongoose.model('Doctor', doctorSchema)
