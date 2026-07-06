// Run this once to create (or reset) the admin login used for the Admin Dashboard.
// Usage:
//   node seed/createAdmin.js
// Reads ADMIN_NAME, ADMIN_USERNAME, ADMIN_PASSWORD from .env if present,
// otherwise falls back to sensible defaults (make sure to change the password after first login!).

import dotenv from 'dotenv'
import connectDB from '../config/db.js'
import Admin from '../models/Admin.js'
import mongoose from 'mongoose'

dotenv.config()

async function run() {
  await connectDB()

  const name = process.env.ADMIN_NAME || 'Clinic Admin'
  const username = (process.env.ADMIN_USERNAME || 'admin').toLowerCase().trim()
  const password = process.env.ADMIN_PASSWORD || 'ChangeMe@123'

  const existing = await Admin.findOne({ username })

  if (existing) {
    existing.name = name
    existing.password = password // will be re-hashed by pre-save hook
    await existing.save()
    console.log(`✅ Admin "${username}" already existed — password reset.`)
  } else {
    await Admin.create({ name, username, password })
    console.log(`✅ Admin "${username}" created.`)
  }

  console.log('----------------------------------------')
  console.log(`Username: ${username}`)
  console.log(`Password: ${password}`)
  console.log('----------------------------------------')
  console.log('⚠️  Log in and consider these your first credentials. Store them safely.')

  await mongoose.disconnect()
  process.exit(0)
}

run().catch((err) => {
  console.error('Failed to create admin:', err)
  process.exit(1)
})
