const Order = require('../models/orderModel');
const Stock = require('../models/stockModel');
const Transaction = require('../models/transactionModel');
const Portfolio = require('../models/portfolioModel');
const asyncHandler = require('express-async-handler');


// buy order processing
exports.buyOrder = asyncHandler(async (req, res) => {
  const { stockId, quantity, price } = req.body;
  const user = req.user;

  if (!stockId || !quantity || !price) {
    res.status(400);
    throw new Error('stockId, quantity and price required');
  }
  const stock = await Stock.findById(stockId);
  if (!stock) {
    res.status(404);
    throw new Error('Stock not found');
  }
  const total = quantity * price;
  if (user.balance < total) {
    res.status(400);
    throw new Error('Insufficient balance');
  }
  // deduct balance
  user.balance -= total;
  await user.save();

  const order = await Order.create({
    user: user._id,
    stock: stock._id,
    symbol: stock.symbol,
    name: stock.name,
    price,
    quantity,
    totalPrice: total,
    orderType: 'buy',
    orderStatus: 'completed'
  });

  await Transaction.create({
    user: user._id,
    type: 'buy',
    stock: stock._id,
    amount: total,
    paymentMode: 'wallet'
  });

  // update portfolio
  let portfolio = await Portfolio.findOne({ userId: user._id });
  if (!portfolio) {
    portfolio = await Portfolio.create({ userId: user._id, name: 'Default', holdings: [] });
  }
  const holding = portfolio.holdings.find(h => h.stockId.toString() === stockId);
  if (holding) {
    const cost = holding.averagePrice * holding.quantity + total;
    holding.quantity += quantity;
    holding.averagePrice = cost / holding.quantity;
  } else {
    portfolio.holdings.push({ stockId, quantity, averagePrice: price });
  }
  await portfolio.save();

  res.status(201).json({ order, balance: user.balance });
});

// sell order processing
exports.sellOrder = asyncHandler(async (req, res) => {
  const { stockId, quantity, price } = req.body;
  const user = req.user;
  if (!stockId || !quantity || !price) {
    res.status(400);
    throw new Error('stockId, quantity and price required');
  }
  const stock = await Stock.findById(stockId);
  if (!stock) {
    res.status(404);
    throw new Error('Stock not found');
  }
  // check holdings
  const portfolio = await Portfolio.findOne({ userId: user._id });
  if (!portfolio) {
    res.status(400);
    throw new Error('No holdings');
  }
  const holding = portfolio.holdings.find(h => h.stockId.toString() === stockId);
  if (!holding || holding.quantity < quantity) {
    res.status(400);
    throw new Error('Insufficient holdings to sell');
  }
  const total = quantity * price;
  // update balance
  user.balance += total;
  await user.save();

  const order = await Order.create({
    user: user._id,
    stock: stock._id,
    symbol: stock.symbol,
    name: stock.name,
    price,
    quantity,
    totalPrice: total,
    orderType: 'sell',
    orderStatus: 'completed'
  });

  await Transaction.create({
    user: user._id,
    type: 'sell',
    stock: stock._id,
    amount: total,
    paymentMode: 'wallet'
  });

  // deduct holdings
  holding.quantity -= quantity;
  if (holding.quantity === 0) {
    portfolio.holdings = portfolio.holdings.filter(h => h.stockId.toString() !== stockId);
  }
  await portfolio.save();

  res.status(201).json({ order, balance: user.balance });
});



// get orders for logged-in user
exports.getUserOrders = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
  res.status(200).json(orders);
});



// admin: update order status
exports.updateOrderStatus = asyncHandler(async (req, res) => {
  const { orderId } = req.params;
  const { status } = req.body;
  const order = await Order.findById(orderId);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  order.orderStatus = status;
  await order.save();
  res.status(200).json({ order });
});



// cancel order (if pending)
exports.cancelOrder = asyncHandler(async (req, res) => {
  const { orderId } = req.params;
  const order = await Order.findById(orderId);
  if (!order) {
    res.status(404);
    throw new Error('Order not found');
  }
  if (order.orderStatus !== 'pending') {
    res.status(400);
    throw new Error('Only pending orders can be cancelled');
  }
  order.orderStatus = 'cancelled';
  await order.save();
  res.status(200).json({ order });
});

// admin: get all orders (populate user and stock details)
exports.getAllOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find()
    .populate('user', 'username email')
    .sort({ createdAt: -1 });
  res.status(200).json(orders);
});
