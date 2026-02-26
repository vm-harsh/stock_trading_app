const Stock = require('../models/stockModel');
const asyncHandler = require('express-async-handler');
const { fetchRealtime, fetchHistorical } = require('../utils/marketService');


// create new stock (admin)
exports.createStock = asyncHandler(async (req, res) => {
  const { symbol, name, exchange, sector, currentPrice } = req.body;
  if (!symbol || !name || !exchange) {
    res.status(400);
    throw new Error('symbol, name and exchange are required');
  }
  const existing = await Stock.findOne({ symbol });
  if (existing) {
    res.status(400);
    throw new Error('Stock already exists');
  }
  const stockData = { symbol, name, exchange, sector };
  if (currentPrice !== undefined) stockData.currentPrice = currentPrice;
  const stock = await Stock.create(stockData);
  res.status(201).json({ message: 'Stock created', stock });
});



// list stocks with optional pagination/filter
exports.getAllStocks = asyncHandler(async (req, res) => {
  const { page = 1, limit = 50, symbol, sector } = req.query;
  const filter = {};
  if (symbol) filter.symbol = symbol.toUpperCase();
  if (sector) filter.sector = sector;
  const stocks = await Stock.find(filter)
    .sort({ name: 1 })
    .skip((page - 1) * limit)
    .limit(parseInt(limit, 10));
  res.status(200).json(stocks);
});



// get stock by id or symbol
exports.getSingleStock = asyncHandler(async (req, res) => {
  const { stockId, symbol } = req.params;
  let stock;
  if (stockId) stock = await Stock.findById(stockId);
  else if (symbol) stock = await Stock.findOne({ symbol: symbol.toUpperCase() });
  if (!stock) {
    res.status(404);
    throw new Error('Stock not found');
  }
  res.status(200).json(stock);
});



// update stock (admin)
exports.updateStock = asyncHandler(async (req, res) => {
  const { stockId } = req.params;
  const data = req.body;
  const stock = await Stock.findById(stockId);
  if (!stock) {
    res.status(404);
    throw new Error('Stock not found');
  }
  Object.assign(stock, data);
  await stock.save();
  res.status(200).json({ message: 'Stock updated', stock });
});



// delete stock (admin)
exports.deleteStock = asyncHandler(async (req, res) => {
  const { stockId } = req.params;
  const stock = await Stock.findByIdAndDelete(stockId);
  if (!stock) {
    res.status(404);
    throw new Error('Stock not found');
  }
  res.status(200).json({ message: 'Stock deleted' });
});

// real-time quote endpoint
exports.getLiveQuote = asyncHandler(async (req, res) => {
  const { symbol } = req.params;
  const quote = await fetchRealtime(symbol);
  if (!quote) {
    res.status(404);
    throw new Error('Quote not found');
  }
  res.status(200).json(quote);
});

// historical data endpoint
exports.getHistoricalData = asyncHandler(async (req, res) => {
  const { symbol } = req.params;
  const history = await fetchHistorical(symbol);
  res.status(200).json(history);
});
