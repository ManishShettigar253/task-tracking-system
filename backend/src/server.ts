import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import taskRoutes from './routes/taskRoutes';
import authRoutes from './routes/authRoutes';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware setup
app.use(cors({
    origin: '*', // Allow all origins (for dev)
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(bodyParser.json());

// Route setup
app.use('/api/tasks', taskRoutes);
app.use('/api/auth', authRoutes);

import pool from './db';

// Start the server
// Start the server
const startServer = async () => {
    try {
        await pool.query('SELECT NOW()');
        console.log(`Database connected successfully.`);
        
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('Database connection failed:', err);
        process.exit(1);
    }
};

startServer();
//npx ts-node src/server.ts - cmd to run