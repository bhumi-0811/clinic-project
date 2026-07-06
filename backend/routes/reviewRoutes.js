import express from 'express'
import { protectAdmin } from '../middleware/authMiddleware.js'
import {
  createReview,
  getReviews,
  getAllReviewsAdmin,
  updateReviewApproval,
  deleteReview,
} from '../controllers/reviewController.js'

const router = express.Router()

router.post('/', createReview)
router.get('/', getReviews)
router.get('/all', protectAdmin, getAllReviewsAdmin)
router.patch('/:id/approve', protectAdmin, updateReviewApproval)
router.delete('/:id', protectAdmin, deleteReview)

export default router
