import express from "express"
import protect from '../middlewares/authMiddleware.js'
import adminOnly from '../middlewares/adminMiddleware.js'
import { getAllTickets } from '../controllers/ticketController.js'

const router = express.Router()

router.get('/tickets', protect, adminOnly, getAllTickets);

export default router