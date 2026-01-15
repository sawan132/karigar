const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema(
  {
    conversationId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Conversation',
      required: [true, 'Conversation ID is required'],
    },
    senderId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Sender ID is required'],
    },
    receiverId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Receiver ID is required'],
    },
    content: {
      type: String,
      required: [true, 'Message content is required'],
    },
    attachments: [
      {
        url: String,
        type: String, // 'image', 'document', 'audio', etc.
      },
    ],
    isRead: {
      type: Boolean,
      default: false,
    },
    readAt: Date,
    messageType: {
      type: String,
      enum: ['text', 'image', 'document'],
      default: 'text',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Message', messageSchema);
