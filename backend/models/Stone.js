const mongoose = require('mongoose');

const stoneSchema = new mongoose.Schema({
  stoneNumber: { type: String, required: true },
  available: { type: Boolean, default: true },
  bookedBy: String,
  bookedAt: Date,
  bookedUntil: Date
}, { timestamps: true });

module.exports = mongoose.model('Stone', stoneSchema);
