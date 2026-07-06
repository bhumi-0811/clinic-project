import express from 'express'
import { getActiveDoctorsPublic } from '../controllers/doctorManagementController.js'

const router = express.Router()

router.get('/', getActiveDoctorsPublic)

export default router
