import express from "express";
import User from "../models/User.js";
import bcrypt from "bcryptjs";

const router = express.Router();

// POST /api/auth/login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Email and password are required" });
  }

  try {
    let user = await User.findOne({ email });

    if (!user) {
      // Auto-create user if not found
      const newUser = new User({
        name: "Guest",  // default name
        email,
        password
      });
      await newUser.save();

      return res.status(201).json({
        message: "User created and logged in successfully",
        userId: newUser._id,
        name: newUser.name,
        email: newUser.email
      });
    }

    // User exists → check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid password" });

    res.json({
      message: "Login successful",
      userId: user._id,
      name: user.name,
      email: user.email
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;
