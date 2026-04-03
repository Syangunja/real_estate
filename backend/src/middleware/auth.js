const jwt = require('jsonwebtoken');

/**
 * Middleware to verify JWT token from httpOnly cookie
 * Expects cookie named 'token'
 * Attaches decoded user info to req.user
 */
const authMiddleware = (req, res, next) => {
  // Get token from httpOnly cookie
  const token = req.cookies?.token;

  // No token provided
  if (!token) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user info to request object
    req.user = {
      id: decoded.userId,
      email: decoded.email,
    };

    next();
  } catch (error) {
    // Invalid or expired token
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }
};

module.exports = authMiddleware;
