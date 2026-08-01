const express = require("express");
const router = express.Router();
const Contact = require("../models/Contact");

// ===== SAVE MESSAGE =====
router.post("/", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();

    res.json({ success: true, msg: "Message saved successfully" });

  } catch (err) {
    res.status(500).json({ success: false, msg: err.message });
  }
});

// ===== GET ALL MESSAGES (optional) =====
router.get("/", async (req, res) => {
  const data = await Contact.find();
  res.json(data);
});

router.post("/", async (req, res) => {
  try {
    console.log("BODY:", req.body);   // 🔥 ADD THIS

    const contact = new Contact(req.body);
    await contact.save();

    res.json({ success: true, msg: "Message saved successfully" });

  } catch (err) {
    console.log("ERROR:", err.message);  // 🔥 ADD THIS
    res.status(500).json({ success: false, msg: err.message });
  }
});

module.exports = router;