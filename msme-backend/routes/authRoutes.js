const express = require("express");
const router = express.Router();
const User = require("../models/User");

// ===== REGISTER =====
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const exists = await User.findOne({ username });
    if (exists) {
      return res.json({ success: false, msg: "User already exists" });
    }

    const user = new User({ username, email, password });
    await user.save();

    res.json({ success: true, msg: "Account created" });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

// ===== LOGIN =====
router.post("/login", async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await User.findOne({ username, password });

    if (!user) {
      return res.json({ success: false, msg: "Invalid credentials" });
    }

    res.json({ success: true, msg: "Login successful", user });

  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
});

module.exports = router;