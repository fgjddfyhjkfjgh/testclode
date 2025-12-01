const express = require('express');
const cors = require('cors');
const path = require('path');
const { initializeDatabase } = require('./config/database');

// Import routes
const contactsRouter = require('./routes/contacts');
const productsRouter = require('./routes/products');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Initialize database
initializeDatabase();

// Middleware
app.use(cors({
  origin: ['http://localhost:5500', 'http://127.0.0.1:5500', 'http://localhost:3001', 'http://127.0.0.1:3001'],
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from frontend (parent directory)
app.use(express.static(path.join(__dirname, '..')));

// API Routes
app.use('/api/contacts', contactsRouter);
app.use('/api/products', productsRouter);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'WaveShaper API is running',
    timestamp: new Date().toISOString()
  });
});

// API documentation endpoint
app.get('/api', (req, res) => {
  res.json({
    name: 'WaveShaper API',
    version: '1.0.0',
    endpoints: {
      health: {
        'GET /api/health': 'Check API status'
      },
      contacts: {
        'POST /api/contacts': 'Submit contact form',
        'GET /api/contacts': 'List all contacts (admin)',
        'GET /api/contacts/:id': 'Get contact by ID',
        'PATCH /api/contacts/:id/status': 'Update contact status',
        'DELETE /api/contacts/:id': 'Delete contact'
      },
      products: {
        'GET /api/products': 'List all products',
        'GET /api/products/categories': 'Get all categories',
        'GET /api/products/:idOrSlug': 'Get product by ID or slug',
        'POST /api/products': 'Create product (admin)',
        'PUT /api/products/:id': 'Update product (admin)',
        'DELETE /api/products/:id': 'Delete product (admin)'
      }
    }
  });
});

// Serve index.html for root and unknown routes (SPA support)
app.get('*', (req, res) => {
  // Don't serve index.html for API routes
  if (req.path.startsWith('/api')) {
    return res.status(404).json({
      success: false,
      message: 'API endpoint not found'
    });
  }
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║   🏄 WaveShaper API Server                            ║
║                                                       ║
║   Server running on: http://localhost:${PORT}           ║
║   API Documentation: http://localhost:${PORT}/api       ║
║   Health Check: http://localhost:${PORT}/api/health     ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
  `);
});

module.exports = app;
