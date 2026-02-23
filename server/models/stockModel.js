const mongoose = require('mongoose');

const stockSchema = new mongoose.Schema({
  symbol: { type: String, required: true, unique: true },
  name: { type: String, required: true, unique: true },
  price: { type: Number, required: true },
  available_quantity: { type: Number, required: true },
  stock_exchange: { type: String, required: true }
},{timestamps: true});


const stockModel = mongoose.model('Stock', stockSchema);

module.exports = stockModel;