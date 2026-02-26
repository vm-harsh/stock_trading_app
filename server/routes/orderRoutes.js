const express = require('express');
const router = express.Router();

const orderController = require('../controllers/orderController');
const authMiddleware = require('../middlewares/authMiddleware');


// ✅ Place buy/sell orders
const adminMiddleware = require('../middlewares/adminMiddleware');
router.post('/buy', authMiddleware, orderController.buyOrder);
router.post('/sell', authMiddleware, orderController.sellOrder);


// ✅ Get Logged-in User Orders
router.get('/my', authMiddleware, orderController.getUserOrders);
// admin may view all orders
router.get('/all', authMiddleware, adminMiddleware, orderController.getAllOrders);


// ✅ Update Order Status (Admin/System)
router.put('/update/:orderId', authMiddleware, adminMiddleware, orderController.updateOrderStatus);


// ✅ Cancel Order
router.put('/cancel/:orderId', authMiddleware, orderController.cancelOrder);


module.exports = router;