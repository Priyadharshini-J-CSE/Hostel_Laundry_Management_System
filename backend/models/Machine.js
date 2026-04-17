const mongoose = require('mongoose');

const machineSchema = new mongoose.Schema({
  machineNumber: { type: String, required: true },
  available: { type: Boolean, default: true },
  bookedBy: String,
  bookedAt: Date,
  bookedUntil: Date
}, { timestamps: true });

module.exports = mongoose.model('Machine', machineSchema);
