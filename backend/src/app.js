import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js'
import userRoutes from './routes/userRoutes.js'
import ticekRoutes from './routes/ticketRoutes.js'

const app = express();

// Allow frontend communication
app.use(cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173'
}));


// Parse incoming JSON requests
app.use(express.json());


// auth routes
app.use('/api/auth', authRoutes)

// user Routes
app.use('/api/users', userRoutes)

// ticket routes
app.use('/api/tickets', ticekRoutes)

// Health check API
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Support Ticket Management API is running'
    });
});

export default app;
