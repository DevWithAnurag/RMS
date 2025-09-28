import Order from "../models/Order.js";
import Cart from "../models/Cart.js";

// 📦 Place an Order (if not using Razorpay)
export const placeOrder = async (req, res) => {
  try {
    const { username } = req.body;
    console.log("Placing order for user:", username);

    const cart = await Cart.findOne({ user: username }).populate(
      "items.menuItem"
    );

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const totalAmount = cart.items.reduce(
      (acc, item) => acc + item.menuItem.price * item.quantity,
      0
    );

    const orderItems = cart.items.map((item) => ({
      menuItem: item.menuItem._id,
      quantity: item.quantity,
    }));

    const order = new Order({
      user: username,
      items: orderItems,
      totalAmount,
      paymentStatus: "Pending", // since no Razorpay here
    });

    await order.save();

    // Optionally clear the cart after order
    await Cart.findOneAndDelete({ user: username });

    console.log("✅ Order placed successfully!");
    res.json(order);
  } catch (error) {
    console.error("❌ Error placing order:", error);
    res.status(500).json({ message: "Error placing order", error });
  }
};

// 🛍 Fetch User's Orders
export const getOrders = async (req, res) => {
  try {
    const { username } = req.params; // from URL like /orders/:username
    const orders = await Order.find({ user: username }).populate(
      "items.itemId"
    );
    console.log(orders);
    res.json(orders);
  } catch (error) {
    console.error("❌ Error fetching orders:", error);
    res.status(500).json({ message: "Error fetching orders", error });
  }
};

export const completeOrder = async (req, res) => {
  const { id } = req.params;
  try {
    const order = await Order.findById(id);
    if (!order) return res.status(404).json({ message: "Order not found" });

    order.status = "completed";
    await order.save();
    res.status(200).json({ message: "Order marked as completed" });
  } catch (error) {
    console.error("Error completing order:", error);
    res.status(500).json({ message: "Failed to complete order" });
  }
};

const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({});
    res.status(200).json(orders);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Failed to fetch orders", error: error.message });
  }
};

export const getOrderHistory = async (req, res) => {
  try {
    const { username } = req.params; // Get username from request params
    const orders = await Order.find({ username }).populate("menuItems"); // Assuming `menuItems` is an array of references to menu items

    if (!orders || orders.length === 0) {
      return res
        .status(404)
        .json({ message: "No orders found for this user." });
    }

    res.status(200).json(orders);
  } catch (error) {
    console.error("Error fetching order history:", error);
    res.status(500).json({ message: "Error fetching order history." });
  }
};

export const getUserOrders = async (req, res) => {
  try {
    // Fetch all orders from the database
    const orders = await Order.find({}).sort({ createdAt: -1 }); // Sort by most recent order
    console.log(orders);
    // If no orders are found
    if (!orders) {
      return res.status(404).json({ message: "No orders found." });
    }

    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const deleteOrder = async (req, res) => {
  try {
    const orderId = req.params.id;
    const deletedOrder = await Order.findByIdAndDelete(orderId);

    if (!deletedOrder) {
      return res.status(404).json({ message: "Order not found" });
    }

    res.status(200).json({ message: "Order deleted successfully" });
  } catch (error) {
    console.error("Error deleting order:", error);
    res.status(500).json({ message: "Server error" });
  }
};
