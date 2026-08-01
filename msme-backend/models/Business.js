const mongoose = require("mongoose");

const businessSchema = new mongoose.Schema({

  bname: { type: String, required: true },

  owner: { type: String, required: true },

  category: { type: String, required: true },

  btype: { type: String, enum: ["Shop", "Service", "Online"] },

  email: {
    type: String,
    required: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  },

  phone: {
    type: String,
    required: true,
    match: /^[6-9]\d{9}$/
  },

  services: [String],

  address: {
    type: String,
    required: true
  },

  pincode: {
    type: Number,
    required: true
  },

  timing: String,

  website: String,
  map: String,

  desc: {
    type: String,
    minlength: 20
  },

  isVerified: {
    type: Boolean,
    default: false
  },

  
  createdBy: {
    type: String,
    required: true
  }

}, { timestamps: true });

module.exports = mongoose.model("Business", businessSchema);