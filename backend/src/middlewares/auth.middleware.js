const jwt = require('jsonwebtoken');
const BlacklistedToken = require('../models/user.blacklisttoken.model');

// Middleware to verify JWT token
const authMiddleware = async (req, res, next) => {
    const token = req.cookies.token || req.headers['authorization']?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }
    try {
        // Check if token is blacklisted
        const blacklisted = await BlacklistedToken.findOne({
            token
        });
        if (blacklisted) {
            return res.status(401).json({ message: 'Token is blacklisted' });
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch (error) {
        res.status(401).json({ message: 'Invalid token', error: error.message });
    }
};

module.exports = authMiddleware;
