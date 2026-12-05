import express from  "express"
import protect from '../middlewares/authMiddleware.js'
import {createTicket,getMyTickets} from "../controllers/ticketController.js"

const router = express.Router()

router.post('/', protect, createTicket)
router.get('/', protect, getMyTickets)

export default router