import express from 'express'
import { protectAdmin } from '../middleware/authMiddleware.js'
import {
  createContactMessage,
  getContactMessages,
  markMessageRead,
  deleteMessage,
} from '../controllers/contactController.js'

const router = express.Router()

router.post('/', createContactMessage)
router.get('/', protectAdmin, getContactMessages)
router.patch('/:id/read', protectAdmin, markMessageRead)
router.delete('/:id', protectAdmin, deleteMessage)

export default router
