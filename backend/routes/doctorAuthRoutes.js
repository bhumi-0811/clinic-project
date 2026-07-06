import express from 'express'
import rateLimit from 'express-rate-limit'
import { loginDoctor, getDoctorProfile } from '../controllers/doctorAuthController.js'
import { protectDoctor } from '../middleware/authMiddleware.js'

const router = express.Router()

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { message: 'Too many login attempts. Please try again in 15 minutes.' },
})

router.post('/login', loginLimiter, loginDoctor)
router.get('/me', protectDoctor, getDoctorProfile)

export default router
