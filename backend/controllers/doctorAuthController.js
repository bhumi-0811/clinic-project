import jwt from 'jsonwebtoken'
import Doctor from '../models/Doctor.js'

function generateToken(doctor) {
  return jwt.sign({ id: doctor._id, role: 'doctor' }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  })
}

export async function loginDoctor(req, res, next) {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' })
    }

    const doctor = await Doctor.findOne({ username: username.toLowerCase().trim() })

    if (!doctor || !(await doctor.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid username or password' })
    }

    if (!doctor.active) {
      return res.status(403).json({ message: 'This account has been deactivated. Contact the clinic admin.' })
    }

    const token = generateToken(doctor)

    res.json({
      token,
      doctor: {
        id: doctor._id,
        name: doctor.name,
        username: doctor.username,
        designation: doctor.designation,
        specializations: doctor.specializations,
      },
    })
  } catch (err) {
    next(err)
  }
}

export async function getDoctorProfile(req, res, next) {
  try {
    res.json({ doctor: req.doctor })
  } catch (err) {
    next(err)
  }
}
