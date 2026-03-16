const express = require('express');
const router = express.Router();
const { addTransaction, getTransactions, deleteTransaction} = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');

// Both routes are protected by our "Security Guard"
router.post('/', protect, addTransaction);
router.get('/', protect, getTransactions);
router.delete('/:id', protect, deleteTransaction); 

module.exports = router;