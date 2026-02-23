const Stock = require('../models/stockModel');


// ✅ Create New Stock (Admin Only)
exports.createStock = async (req, res) => {
  try {
    const { symbol, name, price, available_quantity, stock_exchange } = req.body;

    if (!symbol || !name || !price || !available_quantity || !stock_exchange) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const stock = await Stock.create({
      symbol,
      name,
      price,
      available_quantity,
      stock_exchange
    });

    res.status(201).json({
      message: "Stock created successfully",
      stock
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ✅ Get All Stocks (User + Admin)
exports.getAllStocks = async (req, res) => {
  try {
    const stocks = await Stock.find().sort({ name: 1 });

    res.status(200).json(stocks);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ✅ Get Single Stock
exports.getSingleStock = async (req, res) => {
  try {
    const { stockId } = req.params;

    const stock = await Stock.findById(stockId);

    if (!stock) {
      return res.status(404).json({ message: "Stock not found" });
    }

    res.status(200).json(stock);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ✅ Update Stock (Admin)
exports.updateStock = async (req, res) => {
  try {
    const { stockId } = req.params;
    const { price, available_quantity } = req.body;

    const stock = await Stock.findById(stockId);

    if (!stock) {
      return res.status(404).json({ message: "Stock not found" });
    }

    if (price !== undefined) stock.price = price;
    if (available_quantity !== undefined) stock.available_quantity = available_quantity;

    await stock.save();

    res.status(200).json({
      message: "Stock updated successfully",
      stock
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ✅ Delete Stock (Admin)
exports.deleteStock = async (req, res) => {
  try {
    const { stockId } = req.params;

    const stock = await Stock.findById(stockId);

    if (!stock) {
      return res.status(404).json({ message: "Stock not found" });
    }

    await stock.deleteOne();

    res.status(200).json({
      message: "Stock deleted successfully"
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};