const express = require("express");
const router = express.Router();
const Business = require("../models/Business");

// ===== ADD BUSINESS =====
router.post("/add", async (req, res) => {
  try {
    const business = new Business(req.body);
    await business.save();
    res.json({ message: "Business added successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ===== GET ALL =====
router.get("/", async (req, res) => {
  try {
    const data = await Business.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ===== GET ONE BY ID =====
router.get("/:id", async (req, res) => {
  try {
    const data = await Business.findById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ===== UPDATE BUSINESS =====
router.put("/:id", async (req, res) => {
  try {
    const updated = await Business.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    await Business.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;