// Run this once to create (or reset) the first Doctor Portal login for Dr. Amit Nikam.
// Once this exists, the admin can create/manage additional doctor accounts from
// the Admin Dashboard → Doctors tab instead of running this script again.
//
// Usage:
//   node seed/createDoctor.js

import dotenv from 'dotenv'
import connectDB from '../config/db.js'
import Doctor from '../models/Doctor.js'
import mongoose from 'mongoose'

dotenv.config()

async function run() {
  await connectDB()

  const name = process.env.DOCTOR_NAME || 'Dr. Amit Nikam'
  const username = (process.env.DOCTOR_USERNAME || 'dr.amit').toLowerCase().trim()
  const password = process.env.DOCTOR_PASSWORD || 'ChangeMe@123'
  const designation = 'Consultant Dermatologist'
  const specializations = ['Clinical Dermatology', 'Aesthetic & Cosmetic Treatments', 'Hair & Scalp Disorders', 'Mental Wellness Counselling']

  const existing = await Doctor.findOne({ username })

  if (existing) {
    existing.name = name
    existing.password = password // re-hashed by pre-save hook
    existing.active = true
    await existing.save()
    console.log(`✅ Doctor "${username}" already existed — password reset.`)
  } else {
    await Doctor.create({ name, username, password, designation, specializations })
    console.log(`✅ Doctor "${username}" created.`)
  }

  console.log('----------------------------------------')
  console.log(`Username: ${username}`)
  console.log(`Password: ${password}`)
  console.log('----------------------------------------')
  console.log('⚠️  Log in at /doctor/login and consider these your first credentials.')
  console.log('Note: this name must exactly match the "Preferred Doctor" value on appointments')
  console.log('for this doctor to see their bookings (the public booking dropdown now pulls from')
  console.log('the Doctors list automatically).')

  await mongoose.disconnect()
  process.exit(0)
}

run().catch((err) => {
  console.error('Failed to create doctor:', err)
  process.exit(1)
})
