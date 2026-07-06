import express from 'express'
import { protectAdmin } from '../middleware/authMiddleware.js'
import { getFaqs, createFaq, updateFaq, deleteFaq } from '../controllers/faqController.js'

const router = express.Router()

router.get('/', getFaqs)
router.post('/', protectAdmin, createFaq)
router.put('/:id', protectAdmin, updateFaq)
router.delete('/:id', protectAdmin, deleteFaq)

export default router
