const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket');
const Service = require('../models/Service');

// Create a new ticket
router.post('/', async (req, res) => {
    try {
        const { customerName, mobile, serviceType, preferredDate } = req.body;

        const service = await Service.findById(serviceType);
        if (!service) {
            return res.status(400).json({ message: 'Invalid service type' });
        }

        const ticket = new Ticket({
            customerName,
            mobile,
            serviceType,
            serviceName: service.name,
            preferredDate: preferredDate || null,
        });

        await ticket.save();

        // Count waiting tickets ahead
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const waitingAhead = await Ticket.countDocuments({
            serviceType,
            status: 'waiting',
            createdAt: { $gte: today },
            ticketNumber: { $lt: ticket.ticketNumber },
        });

        const estimatedWait = waitingAhead * service.estimatedWaitMinutes;

        // Emit socket event
        const io = req.app.get('io');
        if (io) {
            io.emit('ticketCreated', { ticket, estimatedWait });
        }

        res.status(201).json({
            ticket,
            estimatedWait,
            position: waitingAhead + 1,
        });
    } catch (error) {
        console.error('Create ticket error:', error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get all tickets (with optional filters)
router.get('/', async (req, res) => {
    try {
        const { status, serviceType, date } = req.query;
        const filter = {};

        if (status) filter.status = status;
        if (serviceType) filter.serviceType = serviceType;

        if (date) {
            const start = new Date(date);
            start.setHours(0, 0, 0, 0);
            const end = new Date(date);
            end.setHours(23, 59, 59, 999);
            filter.createdAt = { $gte: start, $lte: end };
        } else {
            // Default to today
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            filter.createdAt = { $gte: today };
        }

        const tickets = await Ticket.find(filter)
            .populate('serviceType', 'name icon')
            .sort({ ticketNumber: 1 });

        res.json(tickets);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// Get single ticket
router.get('/:id', async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id).populate('serviceType', 'name icon');
        if (!ticket) {
            return res.status(404).json({ message: 'Ticket not found' });
        }
        res.json(ticket);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
