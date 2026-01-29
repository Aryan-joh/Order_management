const Order = require("../models/Order");

/* Helper: simulate status updates */
const updateStatus = async (orderId, status) => {
  await Order.findByIdAndUpdate(orderId, { status });
};

/* Create Order */
exports.createOrder = async (req, res) => {
  const { items, customer } = req.body;

  if (!items || items.length === 0) {
    return res.status(400).json({ message: "Cart cannot be empty" });
  }

  const order = await Order.create({ items, customer });

  // Simulate real-time updates
  setTimeout(() => updateStatus(order._id, "Preparing"), 5000);
  setTimeout(() => updateStatus(order._id, "Out for Delivery"), 10000);
  setTimeout(() => updateStatus(order._id, "Delivered"), 15000);

  res.status(201).json(order);
};

/* Get Order by ID */
exports.getOrderById = async (req, res) => {
  const order = await Order.findById(req.params.id).populate("items.menuId");

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  res.json(order);
};

/* Get Order Status */
exports.getOrderStatus = async (req, res) => {
  const order = await Order.findById(req.params.id);

  if (!order) {
    return res.status(404).json({ message: "Order not found" });
  }

  res.json({
    orderId: order._id,
    status: order.status
  });
};
