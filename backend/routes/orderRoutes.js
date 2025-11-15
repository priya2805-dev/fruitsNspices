// routes/orderRoutes.js
import express from "express";
import Razorpay from "razorpay";
import Order from "../models/Order.js";

const router = express.Router();

// Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Checkout route
router.post("/checkout", async (req, res) => {
  try {
    const { userId, cart } = req.body;

    if (!cart || cart.length === 0) return res.status(400).json({ error: "Cart is empty" });

    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100; // in paise

    // Create Razorpay order
    const options = {
      amount: totalAmount,
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    };

    const order = await razorpay.orders.create(options);

    // Save order in DB (status: pending)
    const newOrder = new Order({
      userId,
      products: cart,
      totalAmount: totalAmount / 100,
      razorpayOrderId: order.id,
      status: "pending",
    });
    await newOrder.save();

    res.json({ orderId: order.id, amount: totalAmount });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

export default router;
