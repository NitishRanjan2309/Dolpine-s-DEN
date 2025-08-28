const mongoose = require('mongoose');


const roomSchema = new mongoose.Schema({
hotelId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hotel', required: true, index: true },
roomType: { type: String, required: true },
pricePerNight: { type: Number, required: true },
amenities: [{ type: String }],
maxGuests: { type: Number, default: 2 },
isAvailable: { type: Boolean, default: true }
}, { timestamps: true });


module.exports = mongoose.model('Room', roomSchema);