import express from  "express"
import protect from '../middlewares/authMiddleware.js'
import {createTicket,getMyTickets, getTicketById} from "../controllers/ticketController.js"

const router = express.Router()

router.post('/', protect, createTicket)
router.get('/', protect, getMyTickets)
router.get('/:id', protect, getTicketById)

export default router