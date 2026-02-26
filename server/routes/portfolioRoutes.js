const express = require('express');
const router = express.Router();
const portfolioController = require('../controllers/portfolioController');
const authMiddleware = require('../middlewares/authMiddleware');

// create portfolio
router.post('/create', authMiddleware, portfolioController.createPortfolio);

// list user's portfolios
router.get('/', authMiddleware, portfolioController.getUserPortfolios);

// add or update holding
router.put('/:portfolioId/holdings', authMiddleware, portfolioController.addOrUpdateHolding);

// delete portfolio
router.delete('/:portfolioId', authMiddleware, portfolioController.deletePortfolio);

// portfolio performance analysis
router.get('/:portfolioId/performance', authMiddleware, portfolioController.getPortfolioPerformance);

module.exports = router;