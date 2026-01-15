const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema(
  {
    hireId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hire',
      required: [true, 'Hire ID is required'],
    },
    workerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Worker',
      required: [true, 'Worker ID is required'],
    },
    posterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Poster ID is required'],
    },
    amount: {
      type: Number,
      required: [true, 'Amount is required'],
      min: 0,
    },
    paymentMethod: {
      type: String,
      enum: ['card', 'netbanking', 'upi', 'wallet', 'cash'],
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'pending',
    },
    transactionRef: {
      type: String,
      unique: true,
    },
    description: String,
    failureReason: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Transaction', transactionSchema);
