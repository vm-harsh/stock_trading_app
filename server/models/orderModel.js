const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  stock: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Stock',
    required: true
  },
  symbol: String,
  name: String,
  price: Number,
  quantity: Number,
  totalPrice: Number,
  stockType: { type: String, enum: ['intraday', 'delivery'], default: 'delivery' },
  orderType: { type: String, enum: ['buy', 'sell'], required: true },
  orderStatus: { type: String, enum: ['pending', 'completed', 'cancelled'], default: 'pending', index: true }
}, { timestamps: true });

orderSchema.pre('save', function(next) {
  if (this.quantity && this.price) {
    this.totalPrice = this.quantity * this.price;
  }
  next();
});



const orderModel = mongoose.model('Order', orderSchema);

module.exports = orderModel;