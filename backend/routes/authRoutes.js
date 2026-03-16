const express = require('express');
const router = express.Router();
const { 
    registerUser, 
    loginUser, 
    getMe, 
    updateBudget // We will add this controller function
} = require('../controllers/authController');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/auth/register
router.post('/register', registerUser);

// @route   POST /api/auth/login
router.post('/login', loginUser);

// @route   GET /api/auth/me
// Protected route to get current user data
router.get('/me', protect, getMe);

// @route   PUT /api/auth/update-budget
// New route for Feature #1: Monthly Budgeting
router.put('/update-budget', protect, updateBudget);

module.exports = router;