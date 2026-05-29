const mongoose = require('mongoose');

// car schema
const carSchema = new mongoose.Schema(
    {
        carType: { type: String, required: true },
        carSize: { type: String, required: true },
        phoneNumber: { type: String, required: true },
        driverName: { type: String, required: true },
        plateNumber: { type: String, required: true },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Car', carSchema);