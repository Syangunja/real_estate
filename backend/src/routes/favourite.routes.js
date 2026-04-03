const express = require('express');
const {
  getFavourites,
  addFavourite,
  removeFavourite,
  checkFavourite,
} = require('../controllers/favourite.controller');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// All favourite routes require authentication
router.use(authMiddleware);

// Routes
router.get('/', getFavourites);                    // Get all my favourites
router.post('/', addFavourite);                    // Add a favourite
router.delete('/:propertyId', removeFavourite);    // Remove a favourite
router.get('/check/:propertyId', checkFavourite);  // Check if favourited

module.exports = router;
