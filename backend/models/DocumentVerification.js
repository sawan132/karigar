const mongoose = require('mongoose');

const documentVerificationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'User ID is required'],
      unique: true,
    },
    documents: [
      {
        documentType: {
          type: String,
          enum: ['aadhaar', 'voterCard', 'drivingLicense', 'passport', 'panCard'],
          required: true,
        },
        documentNumber: {
          type: String,
          required: true,
        },
        fileName: String,
        filePath: String,
        uploadedAt: {
          type: Date,
          default: Date.now,
        },
        extractedData: {
          fullName: String,
          dateOfBirth: Date,
          gender: String,
          address: String,
          documentExpiry: Date,
          // For Aadhaar
          aadhaarNumber: String,
          // For Driving License
          licenseNumber: String,
          validUpto: Date,
          licenseClass: String,
          // For Voter Card
          voterCardNumber: String,
          // For Passport
          passportNumber: String,
          fatherName: String,
          // For PAN
          panNumber: String,
        },
        verificationStatus: {
          type: String,
          enum: ['pending', 'verified', 'rejected'],
          default: 'pending',
        },
        verificationNotes: String,
        verifiedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
        },
        verifiedAt: Date,
      },
    ],
    overallVerificationStatus: {
      type: String,
      enum: ['pending', 'verified', 'rejected'],
      default: 'pending',
    },
    rejectionReason: String,
    isWorkerApproved: {
      type: Boolean,
      default: false,
    },
    approvedAt: Date,
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('DocumentVerification', documentVerificationSchema);
