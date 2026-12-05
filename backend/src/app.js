import express from 'express';
import cors from 'cors';

const app = express();

// Allow frontend communication
app.use(cors({
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173'
}));

// Parse incoming JSON requests
app.use(express.json());

// Health check API
app.get('/api/health', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Support Ticket Management API is running'
    });
});

export default app;
