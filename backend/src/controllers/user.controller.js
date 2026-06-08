const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const BlacklistedToken = require('../models/user.blacklisttoken.model');


/**
 * @route    POST /api/auth/register
 * @desc    Register a new user
 * @access  Public
 */

exports.registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;
        console.log(req.body);

        if(!username || !email || !password) {
            return res.status(400).json({
                message: 'Please provide all required fields'
            });
        }
        // Check if user already exists
        const existingUser = await userModel.findOne({
            $or: [{ email }, { username }]
        });
        if (existingUser) {
            return res.status(400).json({
                message: 'User already exists'
            });
        }

       const hashedPassword = await bcrypt.hash(password, 10);

        // Create new user
        const newUser = new userModel({
            username,
            email,
            password: hashedPassword
        });
        await newUser.save();

        const token = jwt.sign({ id : newUser._id , username : newUser.username}, process.env.JWT_SECRET, { expiresIn: '24h' });
       res.cookie('token', token);

        res.status(201).json({
            message: 'User registered successfully',
            user : newUser
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

exports.loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        console.log(req.body);

        // Check if user exists
        const user = await userModel.findOne({
            email
        });

        if (!user) {
            return res.status(400).json({
                message: 'Invalid credentials'
            });
        }

        // Check if password is correct

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({
                message: 'Invalid credentials'
            });
        }
       
        const token = jwt.sign({ id : user._id , username : user.username}, process.env.JWT_SECRET, { expiresIn: '24h' });
        res.cookie('token', token);

        res.status(200).json({
            message: 'Login successful',
            user
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

exports.logoutUser = async (req, res) => {

    const token = req.cookies.token;
    if (!token) {
        return res.status(400).json({
            message: 'No token provided'
        });
    }   
    try {
         if(token) {
            await BlacklistedToken.create({ token });
        }
        res.clearCookie('token');

        res.status(200).json({
            message: 'Logout successful'

        });
    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }

};

/**
    * @route    GET /api/auth/profile
    * @desc    Get user profile
    * @access  Private
 */

exports.getUserProfile = async (req, res) => {
    try {
         console.log("req.user",req.user);
        const user = await userModel.findById(req.user.id);
       
        if (!user) {
            return res.status(404).json({
                message: 'User not found'
            });
        }
        res.status(200).json({
            user
        });
    } catch (error) {
        res.status(500).json({
            message: 'Server error',
            error: error.message
        });
    }
};

