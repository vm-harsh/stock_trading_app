const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  userId:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  transaction_type:{
    type: String,
    enum: ['buy', 'sell', 'deposit', 'withdrawal'],
    required: true
  },
  payment_mode:{
  type: String,
  enum: ['credit_card', 'debit_card', 'net_banking', 'upi', 'wallet'],
  required: true
  },
  amount:{
    type: Number,
    required: true
  },
  time:{
    type: Date,
    default: Date.now
  }
},{timestamps: true});


const transactionModel = mongoose.model('Transaction', transactionSchema);

module.exports = transactionModel;