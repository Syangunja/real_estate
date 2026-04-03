const express = require('express');
const { register, login, getProfile, logout } = require('../controllers/auth.controller');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Public routes
router.post('/register', register);
router.post('/login', login);

// Protected routes (require authentication)
router.get('/me', authMiddleware, getProfile);
router.post('/logout', authMiddleware, logout);

module.exports = router;
