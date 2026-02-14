const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const Ticket = require('../models/Ticket');
const Service = require('../models/Service');
const auth = require('../middleware/auth');

// Admin login
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const admin = await Admin.findOne({ username });

        if (!admin || !(await admin.matchPassword(password))) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, {
            expiresIn: '24h',
        });

        res.json({ token, username: admin.username });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Serve a ticket (mark as serving)
router.put('/tickets/:id/serve', auth, async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id);
        if (!ticket) {
            return res.status(404).json({ message: 'Ticket not found' });
        }

        if (ticket.status === 'completed') {
            return res.status(400).json({ message: 'Ticket already completed' });
        }

        ticket.status = 'serving';
        ticket.servedAt = new Date();
        await ticket.save();

        const io = req.app.get('io');
        if (io) {
            io.emit('ticketUpdated', ticket);
        }

        res.json(ticket);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Complete a ticket
router.put('/tickets/:id/complete', auth, async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id);
        if (!ticket) {
            return res.status(404).json({ message: 'Ticket not found' });
        }

        ticket.status = 'completed';
        ticket.completedAt = new Date();
        if (!ticket.servedAt) ticket.servedAt = new Date();
        await ticket.save();

        const io = req.app.get('io');
        if (io) {
            io.emit('ticketUpdated', ticket);
        }

        res.json(ticket);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get analytics
router.get('/analytics', auth, async (req, res) => {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Last 7 days stats
        const days = [];
        for (let i = 6; i >= 0; i--) {
            const dayStart = new Date(today);
            dayStart.setDate(dayStart.getDate() - i);
            const dayEnd = new Date(dayStart);
            dayEnd.setHours(23, 59, 59, 999);

            const count = await Ticket.countDocuments({
                createdAt: { $gte: dayStart, $lte: dayEnd },
            });

            days.push({
                date: dayStart.toISOString().split('T')[0],
                count,
            });
        }

        // Service breakdown
        const services = await Service.find({ isActive: true });
        const serviceStats = await Promise.all(
            services.map(async (service) => {
                const total = await Ticket.countDocuments({
                    serviceType: service._id,
                    createdAt: { $gte: today },
                });
                const completed = await Ticket.countDocuments({
                    serviceType: service._id,
                    status: 'completed',
                    createdAt: { $gte: today },
                });
                return {
                    name: service.name,
                    total,
                    completed,
                    waiting: total - completed,
                };
            })
        );

        // Average wait time
        const completedTickets = await Ticket.find({
            status: 'completed',
            createdAt: { $gte: today },
            servedAt: { $ne: null },
        });

        let avgWaitTime = 0;
        if (completedTickets.length > 0) {
            const totalWait = completedTickets.reduce((sum, t) => {
                return sum + (new Date(t.servedAt) - new Date(t.createdAt)) / 60000;
            }, 0);
            avgWaitTime = Math.round(totalWait / completedTickets.length);
        }

        res.json({
            dailyStats: days,
            serviceStats,
            avgWaitTime,
            totalToday: await Ticket.countDocuments({ createdAt: { $gte: today } }),
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get all services
router.get('/services', auth, async (req, res) => {
    try {
        const services = await Service.find().sort({ name: 1 });
        res.json(services);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
