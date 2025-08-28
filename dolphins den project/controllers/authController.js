const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');


const SALT_ROUNDS = parseInt(process.env.SALT_ROUNDS || '10', 10);


// Helper to sign token
const signToken = (user) => {
return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
};


exports.register = async (req, res, next) => {
try {
const { name, email, password } = req.body;
const existing = await User.findOne({ email });
if (existing) return res.status(409).json({ success: false, message: 'Email already registered' });


const hashed = await bcrypt.hash(password, SALT_ROUNDS);
const user = await User.create({ name, email, password: hashed });
const token = signToken(user);
res.status(201).json({ success: true, data: { user: { id: user._id, name: user.name, email: user.email, role: user.role }, token } });
} catch (err) {
next(err);
}
};


exports.login = async (req, res, next) => {
try {
const { email, password } = req.body;
const user = await User.findOne({ email });
if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' });
const match = await bcrypt.compare(password, user.password);
if (!match) return res.status(401).json({ success: false, message: 'Invalid credentials' });


const token = signToken(user);
res.json({ success: true, data: { user: { id: user._id, name: user.name, email: user.email, role: user.role }, token } });
} catch (err) { next(err); }
};


exports.profile = async (req, res, next) => {
try {
// req.user is set by authMiddleware
res.json({ success: true, data: req.user });
} catch (err) { next(err); }
};