const { query } = require('../config/db');

/**
 * Get all favourites for the current user
 * GET /api/favourites
 * Protected route - requires authentication
 */
const getFavourites = async (req, res, next) => {
  try {
    // req.user.id comes from JWT token (set by authMiddleware)
    const result = await query(
      'SELECT property_id, created_at FROM favourites WHERE user_id = $1 ORDER BY created_at DESC',
      [req.user.id]
    );

    // Return just the propertyIds for simplicity
    const propertyIds = result.rows.map(row => row.property_id);

    res.json({
      message: 'Favourites retrieved successfully.',
      count: propertyIds.length,
      propertyIds,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Add a property to favourites
 * POST /api/favourites
 * Body: { propertyId }
 * Protected route - requires authentication
 */
const addFavourite = async (req, res, next) => {
  try {
    const { propertyId } = req.body;

    // Validate propertyId
    if (!propertyId) {
      return res.status(400).json({ error: 'propertyId is required.' });
    }

    // Check if already favourited (prevent duplicates)
    const existing = await query(
      'SELECT id FROM favourites WHERE user_id = $1 AND property_id = $2',
      [req.user.id, propertyId]
    );

    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Property is already in favourites.' });
    }

    // Create new favourite
    const result = await query(
      'INSERT INTO favourites (user_id, property_id) VALUES ($1, $2) RETURNING id, property_id, created_at',
      [req.user.id, propertyId]
    );

    const favourite = result.rows[0];

    res.status(201).json({
      message: 'Property added to favourites.',
      favourite: {
        id: favourite.id,
        propertyId: favourite.property_id,
        createdAt: favourite.created_at,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Remove a property from favourites
 * DELETE /api/favourites/:propertyId
 * Protected route - requires authentication
 */
const removeFavourite = async (req, res, next) => {
  try {
    const { propertyId } = req.params;

    // Find the favourite to ensure it belongs to this user
    const result = await query(
      'SELECT id FROM favourites WHERE user_id = $1 AND property_id = $2',
      [req.user.id, propertyId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Favourite not found.' });
    }

    // Delete the favourite
    await query('DELETE FROM favourites WHERE id = $1', [result.rows[0].id]);

    res.json({
      message: 'Property removed from favourites.',
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Check if a property is in favourites
 * GET /api/favourites/check/:propertyId
 * Protected route - requires authentication
 */
const checkFavourite = async (req, res, next) => {
  try {
    const { propertyId } = req.params;

    const result = await query(
      'SELECT id FROM favourites WHERE user_id = $1 AND property_id = $2',
      [req.user.id, propertyId]
    );

    res.json({
      isFavourite: result.rows.length > 0,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getFavourites, addFavourite, removeFavourite, checkFavourite };
