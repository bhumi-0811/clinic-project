import jwt from 'jsonwebtoken'
import Admin from '../models/Admin.js'
import Doctor from '../models/Doctor.js'

export async function protectAdmin(req, res, next) {
  try {
    let token
    const authHeader = req.headers.authorization

    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1]
    }

    if (!token) {
      return res.status(401).json({ message: 'Not authorized — no token provided' })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    if (decoded.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized as admin' })
    }

    const admin = await Admin.findById(decoded.id).select('-password')
    if (!admin) {
      return res.status(401).json({ message: 'Admin account no longer exists' })
    }

    req.admin = admin
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Not authorized — invalid or expired token' })
  }
}

export async function protectDoctor(req, res, next) {
  try {
    let token
    const authHeader = req.headers.authorization

    if (authHeader && authHeader.startsWith('Bearer ')) {
      token = authHeader.split(' ')[1]
    }

    if (!token) {
      return res.status(401).json({ message: 'Not authorized — no token provided' })
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET)

    if (decoded.role !== 'doctor') {
      return res.status(403).json({ message: 'Not authorized as doctor' })
    }

    const doctor = await Doctor.findById(decoded.id).select('-password')
    if (!doctor) {
      return res.status(401).json({ message: 'Doctor account no longer exists' })
    }
    if (!doctor.active) {
      return res.status(403).json({ message: 'This doctor account has been deactivated. Contact the clinic admin.' })
    }

    req.doctor = doctor
    next()
  } catch (err) {
    return res.status(401).json({ message: 'Not authorized — invalid or expired token' })
  }
}
