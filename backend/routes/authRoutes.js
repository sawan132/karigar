const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect, authorizeWorker, authorizeJobPoster } = require('../middleware/authMiddleware');

// Public routes
router.post('/register', authController.register);
router.post('/login', authController.login);

// Protected routes
router.get('/me', protect, authController.getCurrentUser);
router.put('/update-profile', protect, authController.updateProfile);
router.post('/change-password', protect, authController.changePassword);
router.post('/logout', protect, authController.logout);

module.exports = router;
