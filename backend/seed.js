require('dotenv').config();
const mongoose = require('mongoose');
const Service = require('./models/Service');
const Admin = require('./models/Admin');

const services = [
    {
        name: 'Aadhaar Services',
        icon: 'IdCard',
        description: 'Aadhaar enrollment, update, correction, and reprinting services',
        estimatedWaitMinutes: 20,
    },
    {
        name: 'Ration Card Services',
        icon: 'FileText',
        description: 'New ration card application, renewal, and modifications',
        estimatedWaitMinutes: 15,
    },
    {
        name: 'Certificate Services',
        icon: 'Award',
        description: 'Income, caste, community, and residence certificates',
        estimatedWaitMinutes: 10,
    },
    {
        name: 'Pension Services',
        icon: 'Wallet',
        description: 'Pension application, renewal, and status inquiry',
        estimatedWaitMinutes: 25,
    },
    {
        name: 'Bill Payments',
        icon: 'CreditCard',
        description: 'Electricity, water, and utility bill payments',
        estimatedWaitMinutes: 5,
    },
    {
        name: 'Land & Revenue',
        icon: 'MapPin',
        description: 'Land records, tax receipts, and property-related documents',
        estimatedWaitMinutes: 30,
    },
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        // Clear existing data
        await Service.deleteMany({});
        await Admin.deleteMany({});

        // Seed services
        await Service.insertMany(services);
        console.log('Services seeded successfully');

        // Seed admin
        const admin = new Admin({
            username: 'admin',
            password: 'admin123',
        });
        await admin.save();
        console.log('Admin user created (admin / admin123)');

        console.log('Database seeded successfully!');
        process.exit(0);
    } catch (error) {
        console.error('Seed error:', error);
        process.exit(1);
    }
};

seedDB();
