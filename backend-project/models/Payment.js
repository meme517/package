const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
// payment schema
const paymentSchema = new mongoose.Schema({
    paymentAmount: {
         type: number,
         required: true,
          
        },
    paymentDate: {
         type: Date,
        default: Date.now,
        required: true 
    },
 serviceRecord: { 
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ServiceRecord',
    required: true 
    },
   

    timestamps: true

});
module.exports = mongoose.model('Payment', paymentSchema);