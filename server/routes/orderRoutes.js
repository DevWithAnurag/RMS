import express from "express";
import {
  placeOrder,
  getOrders,
  getUserOrders,
  deleteOrder,
} from "../controllers/orderController.js";
import { completeOrder } from "../controllers/orderController.js";
const router = express.Router();
import Order from "../models/Order.js";

router.post("/place", placeOrder);
router.post("/", getOrders);
router.get("/user/:username", getOrders);
import { getOrderHistory } from "../controllers/orderController.js";

router.put("/complete/:id", completeOrder);
router.get("/order/all/:username", getOrders);

// In your order routes file (e.g., `orderRoutes.js`)
router.delete("/delete/:orderId", async (req, res) => {
  try {
    const order = await Order.findById(req.params.orderId);
    if (!order) return res.status(404).json({ message: "Order not found" });

    // Delete the order from the database
    await order.deleteOne();
    res.status(200).json({ message: "Order deleted successfully" });
  } catch (error) {
    console.error("Error deleting order:", error);
    res.status(500).json({ message: "Failed to delete order" });
  }
});

router.get("/history/:username", async (req, res) => {
  try {
    const { username } = req.params; // Get username from URL params

    // Find orders associated with the username
    const orders = await Order.find({ username: username }).populate(
      "menuItems"
    );

    if (!orders || orders.length === 0) {
      return res.status(404).json({ message: "No orders found." });
    }

    // Return orders as JSON
    res.json(orders);
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ message: "Server error while fetching orders." });
  }
});

router.get("/orders", async (req, res) => {
  try {
    const orders = await Order.find(); // Fetch all orders
    res.json(orders); // Send the orders as a response
  } catch (error) {
    console.error("Error fetching orders:", error);
    res.status(500).json({ message: "Error fetching orders" });
  }
});

router.delete("/:id", deleteOrder);

export default router;
