import express from  "express"
import protect from '../middlewares/authMiddleware.js'
import {createTicket,getMyTickets, getTicketById, updateTicket, deleteTicket} from "../controllers/ticketController.js"

const router = express.Router()

router.post('/', protect, createTicket)
router.get('/', protect, getMyTickets)
router.get('/:id', protect, getTicketById)
router.put('/:id', protect, updateTicket)
router.delete('/:id', protect, deleteTicket)


export default router