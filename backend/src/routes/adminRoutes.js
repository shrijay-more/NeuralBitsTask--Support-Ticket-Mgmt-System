import express from "express"
import protect from '../middlewares/authMiddleware.js'
import adminOnly from '../middlewares/adminMiddleware.js'
import { getAllTickets, updateTicketStatus } from '../controllers/ticketController.js'

const router = express.Router()

router.get('/tickets', protect, adminOnly, getAllTickets);

router.patch('/tickets/:id/status', protect, adminOnly, updateTicketStatus);

export default router