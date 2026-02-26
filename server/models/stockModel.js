const mongoose = require('mongoose');

const priceHistorySchema = new mongoose.Schema({
  date: { type: Date, required: true },
  open: Number,
  high: Number,
  low: Number,
  close: Number,
  volume: Number
}, { _id: false });

const stockSchema = new mongoose.Schema({
  symbol: { type: String, required: true, unique: true, index: true },
  name: { type: String, required: true, unique: true },
  exchange: { type: String, required: true },
  sector: String,
  currentPrice: { type: Number, default: 0 },
  dayHigh: Number,
  dayLow: Number,
  volume: Number,
  marketCap: Number,
  priceHistory: [priceHistorySchema]
}, { timestamps: true });

// optional helper to push new price point
stockSchema.methods.addPricePoint = function(point) {
  this.priceHistory.unshift(point);
  // optionally keep only last n entries
  if (this.priceHistory.length > 365) this.priceHistory.pop();
};


const stockModel = mongoose.model('Stock', stockSchema);

module.exports = stockModel;