import express from 'express'
import { upload } from '../middleware/upload.js'
import { protectAdmin } from '../middleware/authMiddleware.js'
import {
  createAppointment,
  getAppointments,
  updateAppointmentStatus,
  deleteAppointment,
} from '../controllers/appointmentController.js'

const router = express.Router()

router.post('/', upload.single('reports'), createAppointment)
router.get('/', protectAdmin, getAppointments)
router.patch('/:id/status', protectAdmin, updateAppointmentStatus)
router.delete('/:id', protectAdmin, deleteAppointment)

export default router
