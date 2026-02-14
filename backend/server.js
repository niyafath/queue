require('dotenv').config();
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const connectDB = require('./config/db');

// Route imports
const ticketRoutes = require('./routes/tickets');
const queueRoutes = require('./routes/queue');
const adminRoutes = require('./routes/admin');
const Service = require('./models/Service');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173'],
        methods: ['GET', 'POST', 'PUT', 'DELETE'],
    },
});

// Store io instance on app
app.set('io', io);

// Middleware
app.use(cors({
    origin: ['http://localhost:5173', 'http://localhost:3000', 'http://127.0.0.1:5173'],
    credentials: true,
}));
app.use(express.json());

// Routes
app.use('/api/tickets', ticketRoutes);
app.use('/api/queue', queueRoutes);
app.use('/api/admin', adminRoutes);

// Public services endpoint (no auth needed)
app.get('/api/services', async (req, res) => {
    try {
        const services = await Service.find({ isActive: true }).sort({ name: 1 });
        res.json(services);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
});

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Socket.IO connection handling
io.on('connection', (socket) => {
    console.log(`Client connected: ${socket.id}`);

    socket.on('disconnect', () => {
        console.log(`Client disconnected: ${socket.id}`);
    });
});

// Connect to DB and start server
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    server.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
        console.log(`WebSocket server ready`);
    });
});
