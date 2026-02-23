const express = require('express');
const router = express.Router();

const orderController = require('../controllers/orderController');
const authMiddleware = require('../middlewares/authMiddleware');


// ✅ Create Order (Buy / Sell)
router.post('/create', authMiddleware, orderController.createOrder);


// ✅ Get Logged-in User Orders
router.get('/my-orders', authMiddleware, orderController.getUserOrders);


// ✅ Update Order Status (Admin/System)
router.put('/update/:orderId', authMiddleware, orderController.updateOrderStatus);


// ✅ Cancel Order
router.put('/cancel/:orderId', authMiddleware, orderController.cancelOrder);


module.exports = router;