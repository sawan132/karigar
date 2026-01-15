const express = require('express');
const router = express.Router();
const documentVerificationController = require('../controllers/documentVerificationController');
const upload = require('../middleware/uploadMiddleware');

// Worker routes
router.post(
  '/upload/:userId',
  upload.single('document'),
  documentVerificationController.uploadDocument
);

router.get('/:userId/status', documentVerificationController.getVerificationStatus);

// Admin routes
router.get('/admin/pending', documentVerificationController.getPendingDocuments);

router.post(
  '/admin/approve/:verificationId/:documentType',
  documentVerificationController.approveDocument
);

router.post(
  '/admin/reject/:verificationId/:documentType',
  documentVerificationController.rejectDocument
);

module.exports = router;
