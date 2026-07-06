import express from 'express'
import { getDashboardStats } from '../controllers/adminController.js'
import {
  createDoctorAccount,
  getDoctorAccounts,
  updateDoctorAccount,
  deleteDoctorAccount,
} from '../controllers/doctorManagementController.js'
import { protectAdmin } from '../middleware/authMiddleware.js'

const router = express.Router()

router.get('/stats', protectAdmin, getDashboardStats)

router.get('/doctors', protectAdmin, getDoctorAccounts)
router.post('/doctors', protectAdmin, createDoctorAccount)
router.patch('/doctors/:id', protectAdmin, updateDoctorAccount)
router.delete('/doctors/:id', protectAdmin, deleteDoctorAccount)

export default router
