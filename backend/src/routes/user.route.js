const express = require('express');
const authRouter = express.Router();
const UserModel = require('../models/user.model');
const { registerUser, loginUser , logoutUser, getUserProfile} = require('../controllers/user.controller');
const authMiddleware = require('../middlewares/auth.middleware');

// Register route
authRouter.post('/register', registerUser);

// Login route
authRouter.post('/login', loginUser);

// Logout route
authRouter.get('/logout', logoutUser);

// Protected route example
authRouter.get('/get-me',authMiddleware, getUserProfile);

module.exports = authRouter;
