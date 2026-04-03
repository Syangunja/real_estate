require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const authRoutes = require('./routes/auth.routes');
const favouriteRoutes = require('./routes/favourite.routes');

const app = express();
const PORT = process.env.PORT || 3000;

// ============================================
// Middleware
// ============================================

// CORS configuration - allow frontend to make requests
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true, // Allow cookies to be sent with requests
}));

// Parse JSON request bodies
app.use(express.json());

// Parse cookies (for httpOnly JWT tokens)
app.use(cookieParser());

// ============================================
// Routes
// ============================================

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Auth routes
app.use('/api/auth', authRoutes);

// Favourite routes (protected)
app.use('/api/favourites', favouriteRoutes);

// ============================================
// Error Handling Middleware
// ============================================

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found.' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Error:', err.message);

  // Don't expose error details in production
  const message = process.env.NODE_ENV === 'production'
    ? 'Something went wrong.'
    : err.message;

  res.status(err.status || 500).json({
    error: message,
  });
});

// ============================================
// Start Server
// ============================================

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});
