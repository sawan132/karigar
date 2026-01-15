const mongoose = require('mongoose');

const workerSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      unique: true,
    },
    skills: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Skill',
      },
    ],
    hourlyRate: {
      type: Number,
      min: 0,
    },
    dayRate: {
      type: Number,
      min: 0,
    },
    experience: {
      type: Number,
      min: 0,
      default: 0,
    },
    certifications: [
      {
        title: String,
        issuedBy: String,
        issuedDate: Date,
        certificateUrl: String,
      },
    ],
    portfolio: [
      {
        title: String,
        description: String,
        images: [String],
      },
    ],
    availability: {
      type: String,
      enum: ['available', 'unavailable', 'busy'],
      default: 'available',
    },
    serviceRadius: {
      type: Number,
      default: 10, // in km
    },
    location: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        default: [0, 0],
      },
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    rating: {
      average: {
        type: Number,
        min: 0,
        max: 5,
        default: 0,
      },
      count: {
        type: Number,
        default: 0,
      },
    },
    totalJobsCompleted: {
      type: Number,
      default: 0,
    },
    totalEarnings: {
      type: Number,
      default: 0,
    },
    reviews: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Review',
      },
    ],
  },
  { timestamps: true }
);

// Create geospatial index for location-based queries
workerSchema.index({ location: '2dsphere' });

module.exports = mongoose.model('Worker', workerSchema);
