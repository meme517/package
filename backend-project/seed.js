const mongoose = require('mongoose');
require('dotenv').config({ debug: false });

const Package = require('./models/Package');
const Car = require('./models/Car');
const User = require('./models/User');

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        // clear existing data
        await Package.deleteMany({});
        await User.deleteMany({});
        await Car.deleteMany({});

        // create default admin user (hashed password)
        const admin = new User({
            username: 'admin',
            password: 'password123'
        });
        await admin.save();
        console.log('Admin user created');

        const packages = [
            {
                packageName: 'Basic Service',
                packageDescription: 'Exterior hand wash and tire shine',
                packagePrice: 5000,
            },
            {
                packageName: 'Interior Clean',
                packageDescription: 'Vacuuming, dashboard wipe, window cleaning',
                packagePrice: 7000,
            },
            {
                packageName: 'Full Service',
                packageDescription: 'Exterior wash + interior clean + waxing',
                packagePrice: 15000,
            },
        ];

        await Package.insertMany(packages);
        console.log('Default packages seeded');

        // optional sample cars
        const cars = [
            {
                carType: 'Sedan',
                carSize: 'Small',
                phoneNumber: '0712345678',
                driverName: 'John Doe',
                plateNumber: 'KBX-123A',
            },
            {
                carType: 'SUV',
                carSize: 'Large',
                phoneNumber: '0722345678',
                driverName: 'Jane Smith',
                plateNumber: 'KCD-456B',
            },
        ];
        await Car.insertMany(cars);
        console.log('Sample cars seeded');

        console.log('Database seeded successfully');
    } catch (error) {
        console.error('Error seeding data:', error);
    }
};

module.exports = seedData;