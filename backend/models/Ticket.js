const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
    ticketNumber: {
        type: Number,
        unique: true,
    },
    customerName: {
        type: String,
        required: [true, 'Customer name is required'],
        trim: true,
    },
    mobile: {
        type: String,
        required: [true, 'Mobile number is required'],
        trim: true,
    },
    serviceType: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Service',
        required: [true, 'Service type is required'],
    },
    serviceName: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['waiting', 'serving', 'completed'],
        default: 'waiting',
    },
    preferredDate: {
        type: Date,
        default: null,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    servedAt: {
        type: Date,
        default: null,
    },
    completedAt: {
        type: Date,
        default: null,
    },
});

// Auto-increment ticket number
ticketSchema.pre('save', async function (next) {
    if (this.isNew) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const lastTicket = await this.constructor.findOne(
            { createdAt: { $gte: today } },
            {},
            { sort: { ticketNumber: -1 } }
        );
        this.ticketNumber = lastTicket ? lastTicket.ticketNumber + 1 : 1;
    }
    next();
});

module.exports = mongoose.model('Ticket', ticketSchema);
