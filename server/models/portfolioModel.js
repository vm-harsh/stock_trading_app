const mongoose = require('mongoose');

const holdingSchema = new mongoose.Schema({
  stockId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Stock',
    required: true
  },
  quantity: { type: Number, required: true },
  averagePrice: { type: Number, required: true }
});

const portfolioSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  name: { type: String, required: true },
  holdings: [holdingSchema]
}, { timestamps: true });

const portfolioModel = mongoose.model('Portfolio', portfolioSchema);
module.exports = portfolioModel;
