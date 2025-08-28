const Room = require('../models/Room');
const Hotel = require('../models/Hotel');


exports.createRoom = async (req, res, next) => {
try {
const { hotelId, roomType, pricePerNight, amenities, maxGuests, isAvailable } = req.body;
// verify hotel exists
const hotel = await Hotel.findById(hotelId);
if (!hotel) return res.status(404).json({ success: false, message: 'Hotel not found' });


const room = await Room.create({ hotelId, roomType, pricePerNight, amenitie})
if (!room) return res.status(500).json({ success: false, message: 'Failed to create room' });
res.json({ success: true, data: room });
} catch (err) { next(err); }
}