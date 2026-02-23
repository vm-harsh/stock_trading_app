const express = require('express');
const router = express.Router();

const transactionController = require('../controllers/transactionController');
const authMiddleware = require('../middlewares/authMiddleware');


// ✅ Create Transaction (Deposit / Withdrawal)
router.post('/create', authMiddleware, transactionController.createTransaction);


// ✅ Get Logged-in User Transactions
router.get('/my-transactions', authMiddleware, transactionController.getUserTransactions);


module.exports = router;