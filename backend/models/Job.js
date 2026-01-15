const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    posterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Job poster ID is required'],
    },
    title: {
      type: String,
      required: [true, 'Please provide job title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide job description'],
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Skill',
      required: [true, 'Please select a category'],
    },
    location: {
      street: String,
      city: String,
      state: String,
      zipCode: String,
      country: String,
      coordinates: {
        type: {
          type: String,
          enum: ['Point'],
          default: 'Point',
        },
        coordinates: {
          type: [Number], // [longitude, latitude]
        },
      },
    },
    budget: {
      minimum: {
        type: Number,
        required: true,
        min: 0,
      },
      maximum: {
        type: Number,
        required: true,
        min: 0,
      },
    },
    timeline: {
      startDate: Date,
      endDate: Date,
      duration: String, // e.g., "2 weeks", "1 month"
    },
    status: {
      type: String,
      enum: ['open', 'in-progress', 'completed', 'cancelled'],
      default: 'open',
    },
    images: [String],
    acceptedApplicationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'JobApplication',
      default: null,
    },
    applications: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'JobApplication',
      },
    ],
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
jobSchema.index({ 'location.coordinates': '2dsphere' });

module.exports = mongoose.model('Job', jobSchema);
