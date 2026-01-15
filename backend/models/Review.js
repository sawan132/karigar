const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    hireId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Hire',
      required: [true, 'Hire ID is required'],
    },
    reviewerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Reviewer ID is required'],
    },
    workerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Worker',
      required: [true, 'Worker ID is required'],
    },
    posterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
    jobId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Job',
    },
    rating: {
      type: Number,
      required: [true, 'Please provide a rating'],
      min: 1,
      max: 5,
    },
    reviewText: {
      type: String,
      maxlength: [2000, 'Review cannot exceed 2000 characters'],
    },
    reviewType: {
      type: String,
      enum: ['forWorker', 'forPoster'],
      required: true,
    },
    categories: {
      professionalism: Number,
      communication: Number,
      timeliness: Number,
      quality: Number,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Review', reviewSchema);
