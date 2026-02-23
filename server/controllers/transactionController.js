const Transaction = require('../models/transactionModel');
const User = require('../models/userModel');


// ✅ Create Transaction (Deposit / Withdrawal)
exports.createTransaction = async (req, res) => {
  try {
    const userId = req.user.id;
    const { transaction_type, payment_mode, amount } = req.body;

    if (!transaction_type || !payment_mode || !amount) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 💰 Handle Deposit
    if (transaction_type === "deposit") {
      user.balance += amount;
    }

    // 💸 Handle Withdrawal
    if (transaction_type === "withdrawal") {
      if (user.balance < amount) {
        return res.status(400).json({ message: "Insufficient balance" });
      }
      user.balance -= amount;
    }

    await user.save();

    const transaction = await Transaction.create({
      userId,
      transaction_type,
      payment_mode,
      amount
    });

    res.status(201).json({
      message: "Transaction successful",
      transaction,
      updatedBalance: user.balance
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ✅ Get Logged-in User Transactions
exports.getUserTransactions = async (req, res) => {
  try {
    const userId = req.user.id;

    const transactions = await Transaction.find({ userId })
      .sort({ time: -1 });

    res.status(200).json(transactions);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};