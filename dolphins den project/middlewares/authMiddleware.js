const jwt = require('jsonwebtoken');
const User = require('../models/User');


module.exports = async function authMiddleware(req, res, next) {
try {
const authHeader = req.header('Authorization');
if (!authHeader || !authHeader.startsWith('Bearer ')) {
return res.status(401).json({ success: false, message: 'No token provided' });
}
const token = authHeader.split(' ')[1];
const payload = jwt.verify(token, process.env.JWT_SECRET);
const user = await User.findById(payload.id).select('-password');
if (!user) return res.status(401).json({ success: false, message: 'User no longer exists' });
req.user = user; // attach user to request
next();
} catch (err) {
console.error('authMiddleware error', err);
return res.status(401).json({ success: false, message: 'Invalid or expired token' });
}
};