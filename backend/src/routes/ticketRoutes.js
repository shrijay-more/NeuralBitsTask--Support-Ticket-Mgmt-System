import express from  "express"
import protect from '../middlewares/authMiddleware.js'
import {createTicket} from "../controllers/ticketController.js"

const router = express.Router()

router.post('/', protect, createTicket)

export default router