const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please provide skill name'],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide skill description'],
    },
    category: {
      type: String,
      enum: ['construction', 'electrical', 'plumbing', 'painting', 'carpentry', 'welding', 'general'],
      required: true,
    },
    icon: {
      type: String,
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Skill', skillSchema);
