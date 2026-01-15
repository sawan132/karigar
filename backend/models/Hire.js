const mongoose = require('mongoose');

const hireSchema = new mongoose.Schema(
  {
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
      required: [true, 'Job ID is required'],
    },
    applicationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'JobApplication',
      required: true,
    },
    workerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Worker',
      required: [true, 'Worker ID is required'],
    },
    posterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Job poster ID is required'],
    },
    agreedCost: {
      type: Number,
      required: [true, 'Please provide agreed cost'],
      min: 0,
    },
    costType: {
      type: String,
      enum: ['hourly', 'daily', 'project'],
      required: true,
    },
    status: {
      type: String,
      enum: ['active', 'completed', 'cancelled'],
      default: 'active',
    },
    startDate: {
      type: Date,
      required: true,
    },
    endDate: Date,
    completionDate: Date,
    paymentStatus: {
      type: String,
      enum: ['pending', 'partial', 'completed'],
      default: 'pending',
    },
    amountPaid: {
      type: Number,
      default: 0,
      min: 0,
    },
    feedback: {
      fromWorker: String,
      fromPoster: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Hire', hireSchema);
