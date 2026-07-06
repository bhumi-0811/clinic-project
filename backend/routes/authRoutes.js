import express from 'express'
import rateLimit from 'express-rate-limit'
import { loginAdmin, getAdminProfile } from '../controllers/authController.js'
import { protectAdmin } from '../middleware/authMiddleware.js'

const router = express.Router()

// Stricter limiter on login to slow down brute-force attempts
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: 'Too many login attempts. Please try again in 15 minutes.' },
})

router.post('/login', loginLimiter, loginAdmin)
router.get('/me', protectAdmin, getAdminProfile)

export default router
