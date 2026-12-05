import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js'
import userRoutes from './routes/userRoutes.js'
import ticketRoutes from './routes/ticketRoutes.js'
import adminRoutes from './routes/adminRoutes.js';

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
app.use('/api/tickets', ticketRoutes)

// admin routes
app.use('/api/admin', adminRoutes)

// Health check API
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Support Ticket Management API is running'
    });
});

export default app;
