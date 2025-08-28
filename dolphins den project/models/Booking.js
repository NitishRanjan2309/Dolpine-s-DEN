const mongoose = require('mongoose');


const bookingSchema = new mongoose.Schema({
userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
roomId: { type: mongoose.Schema.Types.ObjectId, ref: 'Room', required: true },
hotelId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hotel', required: true },
startDate: { type: Date, required: true },
endDate: { type: Date, required: true },
status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' },
totalPrice: { type: Number, required: true }
}, { timestamps: true });


module.exports = mongoose.model('Booking', bookingSchema);