import crypto from "crypto";
import Cart from "../models/Cart.js";
import Order from "../models/Order.js";
import User from "../models/User.js";

export const verifyPayment = async (req, res) => {
  console.log("🛬 /verify API Hit");
  console.log("📩 Incoming body:", req.body);
  const {
    razorpay_order_id,
    razorpay_payment_id,
    razorpay_signature,
    username,
  } = req.body;
  console.log("📩 Received username from client:", username);
  const sign = razorpay_order_id + "|" + razorpay_payment_id;
  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_SECRET)
    .update(sign.toString())
    .digest("hex");

  if (razorpay_signature !== expectedSignature) {
    return res.status(400).json({ message: "Invalid Signature" });
  }

  console.log("✅ Passed signature verification");

  try {
    const userDoc = await User.findOne({ username });
    if (!userDoc) return res.status(404).json({ message: "User not found" });

    const userCart = await Cart.findOne({ user: username }).populate(
      "items.menuItem"
    );
    console.log("🛒 Cart found:", userCart);

    if (!userCart || userCart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const orderItems = userCart.items.map((item) => ({
      menuItem: item.menuItem._id,
      quantity: item.quantity,
    }));

    const totalAmount = userCart.items.reduce(
      (sum, item) => sum + item.menuItem.price * item.quantity,
      0
    );

    const newOrder = new Order({
      user: username,
      items: orderItems,
      totalAmount,
      paymentId: razorpay_payment_id,
      paymentStatus: "Paid",
      orderId: razorpay_order_id,
    });

    console.log("📦 Saving Order:", JSON.stringify(newOrder, null, 2));

    let savedOrder; // ✅ Declare it outside
    try {
      savedOrder = await newOrder.save(); // ✅ Now accessible later
      console.log("✅ Order saved successfully. Order ID:", savedOrder._id);
    } catch (saveError) {
      console.error("💥 Save Error:", saveError);
      return res.status(500).json({ message: "Order save failed" });
    }

    // Optionally clear the cart
    // await Cart.deleteOne({ user: username });

    return res.status(200).json({
      message: "Payment Verified & Order Placed",
      order: savedOrder,
    });
  } catch (error) {
    console.error("❌ Error while verifying payment:", error);
    return res.status(500).json({ message: "Internal Server Error" });
  }
};
