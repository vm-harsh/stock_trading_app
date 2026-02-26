const Portfolio = require('../models/portfolioModel');
const { getHistoricalDaily } = require('../utils/stockApi');

// create a new portfolio for the logged in user
exports.createPortfolio = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: 'Portfolio name is required' });
    }

    const existing = await Portfolio.findOne({ userId, name });
    if (existing) {
      return res.status(400).json({ message: 'Portfolio with this name already exists' });
    }

    const portfolio = await Portfolio.create({ userId, name, holdings: [] });
    res.status(201).json({ message: 'Portfolio created', portfolio });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// get all portfolios for user
exports.getUserPortfolios = async (req, res) => {
  try {
    const userId = req.user.id;
    const portfolios = await Portfolio.find({ userId }).populate('holdings.stockId');
    res.status(200).json(portfolios);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// add or update a holding inside a portfolio
exports.addOrUpdateHolding = async (req, res) => {
  try {
    const userId = req.user.id;
    const { portfolioId } = req.params;
    const { stockId, quantity, price } = req.body;

    if (!stockId || !quantity || !price) {
      return res.status(400).json({ message: 'stockId, quantity and price are required' });
    }

    const portfolio = await Portfolio.findOne({ _id: portfolioId, userId });
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    const holding = portfolio.holdings.find(h => h.stockId.toString() === stockId);
    if (holding) {
      // update average price and quantity
      const totalCost = holding.averagePrice * holding.quantity + price * quantity;
      holding.quantity += quantity;
      holding.averagePrice = totalCost / holding.quantity;
    } else {
      portfolio.holdings.push({ stockId, quantity, averagePrice: price });
    }

    await portfolio.save();
    res.status(200).json({ message: 'Holding added/updated', portfolio });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// delete a portfolio
exports.deletePortfolio = async (req, res) => {
  try {
    const userId = req.user.id;
    const { portfolioId } = req.params;

    const portfolio = await Portfolio.findOneAndDelete({ _id: portfolioId, userId });
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    res.status(200).json({ message: 'Portfolio deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


// 📊 Evaluate historical performance of a single portfolio
exports.getPortfolioPerformance = async (req, res) => {
  try {
    const userId = req.user.id;
    const { portfolioId } = req.params;
    const portfolio = await Portfolio.findOne({ _id: portfolioId, userId }).populate('holdings.stockId');
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    // for each holding, fetch history and compute simple return
    const performance = [];
    for (const h of portfolio.holdings) {
      const symbol = h.stockId.symbol || h.stockId.name;
      const history = await getHistoricalDaily(symbol);
      // naive return: (latest close - averagePrice) / averagePrice
      if (history.length > 0) {
        const latest = history[0].close;
        performance.push({
          stock: h.stockId,
          averagePrice: h.averagePrice,
          latestPrice: latest,
          returnPct: ((latest - h.averagePrice) / h.averagePrice) * 100
        });
      }
    }

    res.status(200).json({ portfolioId, performance });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
