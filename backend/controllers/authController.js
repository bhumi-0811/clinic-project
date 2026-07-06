import jwt from 'jsonwebtoken'
import Admin from '../models/Admin.js'

function generateToken(admin) {
  return jwt.sign({ id: admin._id, role: admin.role }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  })
}

export async function loginAdmin(req, res, next) {
  try {
    const { username, password } = req.body

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password are required' })
    }

    const admin = await Admin.findOne({ username: username.toLowerCase().trim() })

    if (!admin || !(await admin.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid username or password' })
    }

    const token = generateToken(admin)

    res.json({
      token,
      admin: { id: admin._id, name: admin.name, username: admin.username, role: admin.role },
    })
  } catch (err) {
    next(err)
  }
}

export async function getAdminProfile(req, res, next) {
  try {
    res.json({ admin: req.admin })
  } catch (err) {
    next(err)
  }
}
