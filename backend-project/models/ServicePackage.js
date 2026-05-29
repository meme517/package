const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
// service schema
const serviceSchema = new mongoose.Schema({
    serviceDate: { type: Date,
         required: true,
            default: Date.now,
        },
    carId: { type: mongoose.Schema.Types.ObjectId,
        ref:'Car',
        required: true 
    },
 packageId: { type:mongoose.Schema.Types.ObjectId,
    ref:'Package',
    required: true,
        required: true 
    },
 

});
module.exports = mongoose.model('ServicePackage', serviceSchema);