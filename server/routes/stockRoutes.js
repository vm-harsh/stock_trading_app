const express = require('express');
const router = express.Router();

const stockController = require('../controllers/stockController');
const authMiddleware = require('../middlewares/authMiddleware');


// ✅ Create Stock (Admin)
router.post('/create', authMiddleware, stockController.createStock);


// ✅ Get All Stocks (User + Admin)
router.get('/', authMiddleware, stockController.getAllStocks);


// ✅ Get Single Stock
router.get('/:stockId', authMiddleware, stockController.getSingleStock);


// ✅ Update Stock (Admin)
router.put('/update/:stockId', authMiddleware, stockController.updateStock);


// ✅ Delete Stock (Admin)
router.delete('/delete/:stockId', authMiddleware, stockController.deleteStock);


module.exports = router;