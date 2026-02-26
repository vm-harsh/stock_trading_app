const Transaction = require('../models/transactionModel');
const User = require('../models/userModel');
const asyncHandler = require('express-async-handler');


// deposit or withdrawal
exports.createTransaction = asyncHandler(async (req, res) => {
  const user = req.user;
  const { type, amount, paymentMode, referenceId, stock } = req.body;
  if (!type || !amount) {
    res.status(400);
    throw new Error('type and amount required');
  }
  if (type === 'deposit') {
    user.balance += amount;
  }
  if (type === 'withdraw') {
    if (user.balance < amount) {
      res.status(400);
      throw new Error('Insufficient balance');
    }
    user.balance -= amount;
  }
  await user.save();
  const txn = await Transaction.create({
    user: user._id,
    type,
    amount,
    paymentMode,
    referenceId,
    stock
  });
  res.status(201).json({ transaction: txn, balance: user.balance });
});



// logged-in user's transactions
exports.getUserTransactions = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const txns = await Transaction.find({ user: userId }).sort({ createdAt: -1 });
  res.status(200).json(txns);
});

// admin: all transactions
exports.getAllTransactions = asyncHandler(async (req, res) => {
  const txns = await Transaction.find().sort({ createdAt: -1 });
  res.status(200).json(txns);
});