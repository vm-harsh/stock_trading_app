const Order = require('../models/orderModel');
const Stock = require('../models/stockModel');


// ✅ Create Order (Buy / Sell)
exports.createOrder = async (req, res) => {
  try {
    const { stockId, order_type, quantity, price } = req.body;
    const userId = req.user.id; // from auth middleware

    // Basic validation
    if (!stockId || !order_type || !quantity || !price) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const stock = await Stock.findById(stockId);
    if (!stock) {
      return res.status(404).json({ message: "Stock not found" });
    }

    const order = await Order.create({
      userId,
      stockId,
      order_type,
      quantity,
      price
    });

    res.status(201).json({
      message: "Order created successfully",
      order
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ✅ Get All Orders of Logged In User
exports.getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await Order.find({ userId })
      .populate('stockId')
      .sort({ createdAt: -1 });

    res.status(200).json(orders);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ✅ Update Order Status (Admin or System)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderId } = req.params;
    const { status } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = status;
    await order.save();

    res.status(200).json({
      message: "Order updated successfully",
      order
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// ✅ Cancel Order
exports.cancelOrder = async (req, res) => {
  try {
    const { orderId } = req.params;

    const order = await Order.findById(orderId);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    if (order.status !== "pending") {
      return res.status(400).json({ message: "Only pending orders can be cancelled" });
    }

    order.status = "cancelled";
    await order.save();

    res.status(200).json({
      message: "Order cancelled successfully",
      order
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};