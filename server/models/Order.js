import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  user: {
    type: String, // or mongoose.Schema.Types.ObjectId if you're referencing User model
    required: true
  },
  orderId: {
    type: String,
    required: true
  },
  paymentId: {
    type: String,
    required: true
  },
  items: [
    {
      itemId: String,
      name: String,
      price: Number,
      quantity: Number
    }
  ],
  status: {
    type: String,
    default: "Pending"
  }
}, { timestamps: true });

export default mongoose.model("orders", orderSchema);
