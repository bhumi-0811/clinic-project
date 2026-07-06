import express from 'express'
import { protectDoctor } from '../middleware/authMiddleware.js'
import { getMyAppointments, getMyStats, updateConsultation } from '../controllers/doctorController.js'

const router = express.Router()

router.get('/appointments', protectDoctor, getMyAppointments)
router.get('/stats', protectDoctor, getMyStats)
router.patch('/appointments/:id', protectDoctor, updateConsultation)

export default router
