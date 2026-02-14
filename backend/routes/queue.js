const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket');
const Service = require('../models/Service');

// Get current queue status for all services
router.get('/status', async (req, res) => {
    try {
        const services = await Service.find({ isActive: true });
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const queueStatus = await Promise.all(
            services.map(async (service) => {
                const currentServing = await Ticket.findOne({
                    serviceType: service._id,
                    status: 'serving',
                    createdAt: { $gte: today },
                }).sort({ ticketNumber: 1 });

                const waitingTickets = await Ticket.find({
                    serviceType: service._id,
                    status: 'waiting',
                    createdAt: { $gte: today },
                }).sort({ ticketNumber: 1 });

                const completedCount = await Ticket.countDocuments({
                    serviceType: service._id,
                    status: 'completed',
                    createdAt: { $gte: today },
                });

                const nextTicket = waitingTickets.length > 0 ? waitingTickets[0] : null;

                return {
                    service: {
                        _id: service._id,
                        name: service.name,
                        icon: service.icon,
                    },
                    currentServing: currentServing
                        ? {
                            ticketNumber: currentServing.ticketNumber,
                            customerName: currentServing.customerName,
                        }
                        : null,
                    nextTicket: nextTicket
                        ? {
                            ticketNumber: nextTicket.ticketNumber,
                            customerName: nextTicket.customerName,
                        }
                        : null,
                    waitingCount: waitingTickets.length,
                    completedCount,
                    estimatedWait: waitingTickets.length * service.estimatedWaitMinutes,
                };
            })
        );

        // Overall stats
        const totalToday = await Ticket.countDocuments({ createdAt: { $gte: today } });
        const completedToday = await Ticket.countDocuments({
            status: 'completed',
            createdAt: { $gte: today },
        });

        // Calculate average wait time from completed tickets
        const completedTickets = await Ticket.find({
            status: 'completed',
            createdAt: { $gte: today },
            servedAt: { $ne: null },
        });

        let avgWaitTime = 0;
        if (completedTickets.length > 0) {
            const totalWait = completedTickets.reduce((acc, t) => {
                const wait = (new Date(t.servedAt) - new Date(t.createdAt)) / 60000;
                return acc + wait;
            }, 0);
            avgWaitTime = Math.round(totalWait / completedTickets.length);
        }

        res.json({
            queues: queueStatus,
            stats: {
                totalToday,
                completedToday,
                waitingToday: totalToday - completedToday,
                avgWaitTime,
            },
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
