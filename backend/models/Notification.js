const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
    },
    type: {
      type: String,
      enum: [
        'jobApplication',
        'applicationAccepted',
        'applicationRejected',
        'newMessage',
        'hired',
        'jobCompleted',
        'review',
        'jobPosted',
        'workerVerified',
        'paymentReceived',
        'paymentFailed',
      ],
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
    relatedId: {
      type: mongoose.Schema.Types.ObjectId,
      refPath: 'relatedModel',
    },
    relatedModel: {
      type: String,
      enum: ['Job', 'JobApplication', 'Hire', 'Message', 'Review', 'User'],
    },
    isRead: {
      type: Boolean,
      default: false,
    },
    readAt: Date,
    actionUrl: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model('Notification', notificationSchema);
