const mongoose = require('mongoose');

const laundryRequestSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  studentName: { type: String, required: true },
  description: { type: String, required: true },
  status: { 
    type: String, 
    enum: ['PENDING', 'ACCEPTED', 'REJECTED', 'COLLECTED', 'WASHING', 'IRONING', 'READY_TO_PICK', 'DELIVERED'],
    default: 'PENDING'
  },
  dhobiId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  currentStage: String
}, { timestamps: true });

module.exports = mongoose.model('LaundryRequest', laundryRequestSchema);
