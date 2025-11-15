import express from "express";
import Cart from "../models/Cart.js";

const router = express.Router();

// GET cart by userId
router.get("/:userId", async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.params.userId });
    res.json(cart || { products: [] });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// UPDATE cart
router.post("/update", async (req, res) => {
  try {
    const { userId, products } = req.body;
    let cart = await Cart.findOne({ userId });

    if (cart) {
      cart.products = products;
    } else {
      cart = new Cart({ userId, products });
    }

    await cart.save();
    res.json({ message: "Cart updated successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
