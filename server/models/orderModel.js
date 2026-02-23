const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  userId:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  stockId:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Stock',
    required: true
  },
  order_type:{
    type: String,
    enum: ['buy', 'sell'],
    required: true
  },
  quantity:{
    type: Number,
    required: true
  },
  price:{
    type: Number,
    required: true
  },
  status:{
    type: String,
    enum: ['pending', 'completed', 'cancelled'],
    default: 'pending'
  }
},{timestamps: true});



const orderModel = mongoose.model('Order', orderSchema);

module.exports = orderModel;