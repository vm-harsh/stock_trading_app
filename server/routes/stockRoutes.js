const express = require('express');
const router = express.Router();

const stockController = require('../controllers/stockController');
const authMiddleware = require('../middlewares/authMiddleware');


// ✅ Create Stock (Admin)
const adminMiddleware = require('../middlewares/adminMiddleware');
router.post('/', authMiddleware, adminMiddleware, stockController.createStock);


// ✅ Get All Stocks (User + Admin)
router.get('/', authMiddleware, stockController.getAllStocks);


// ✅ Get Single Stock by id or symbol
router.get('/:stockId', authMiddleware, stockController.getSingleStock);
router.get('/symbol/:symbol', authMiddleware, stockController.getSingleStock);


// ✅ Update Stock (Admin)
router.put('/:stockId', authMiddleware, adminMiddleware, stockController.updateStock);


// ✅ Delete Stock (Admin)
router.delete('/:stockId', authMiddleware, adminMiddleware, stockController.deleteStock);

// 🔄 Real-time quote
router.get('/live/:symbol', authMiddleware, stockController.getLiveQuote);

// 📈 Historical data
router.get('/history/:symbol', authMiddleware, stockController.getHistoricalData);


module.exports = router;