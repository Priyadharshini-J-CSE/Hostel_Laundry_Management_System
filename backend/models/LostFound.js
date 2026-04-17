const mongoose = require('mongoose');

const lostFoundSchema = new mongoose.Schema({
  reportedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  itemDescription: { type: String, required: true },
  imageUrl: String,
  type: { type: String, enum: ['DHOBI', 'STONE_MACHINE'], required: true },
  status: { type: String, enum: ['REPORTED', 'FOUND', 'NOT_FOUND'], default: 'REPORTED' },
  response: String
}, { timestamps: true });

module.exports = mongoose.model('LostFound', lostFoundSchema);
