const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (frontend)
app.use(express.static(path.join(__dirname)));

// In-memory storage for contact submissions (in production, use a database)
const contactSubmissions = [];

// API Routes

// GET - Health check
app.get('/api/health', (req, res) => {
    res.json({
        status: 'ok',
        message: 'WaveShaper API is running',
        timestamp: new Date().toISOString()
    });
});

// POST - Contact form submission
app.post('/api/contact', (req, res) => {
    const { name, email, boardType, experience, message } = req.body;

    // Validation
    if (!name || !email) {
        return res.status(400).json({
            success: false,
            error: 'Name and email are required'
        });
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            error: 'Invalid email format'
        });
    }

    // Create submission object
    const submission = {
        id: Date.now(),
        name,
        email,
        boardType: boardType || 'Not specified',
        experience: experience || 'Not specified',
        message: message || '',
        createdAt: new Date().toISOString()
    };

    // Store submission
    contactSubmissions.push(submission);

    console.log('New contact submission:', submission);

    res.status(201).json({
        success: true,
        message: 'Thank you for your interest! We will contact you within 24 hours.',
        submissionId: submission.id
    });
});

// GET - Get all contact submissions (for admin purposes)
app.get('/api/contacts', (req, res) => {
    res.json({
        success: true,
        count: contactSubmissions.length,
        data: contactSubmissions
    });
});

// GET - Get board types
app.get('/api/boards', (req, res) => {
    const boards = [
        {
            id: 1,
            name: 'The Shortboard',
            price: 650,
            description: 'High-performance turns',
            sizeRange: '5\'6" - 6\'6"',
            skillLevel: 'Experienced surfers',
            finSetups: ['Thruster', 'Quad']
        },
        {
            id: 2,
            name: 'The Fish',
            price: 595,
            description: 'Maximum wave catch',
            sizeRange: '5\'4" - 6\'2"',
            skillLevel: 'Great for smaller waves',
            finSetups: ['Twin', 'Quad']
        },
        {
            id: 3,
            name: 'The Longboard',
            price: 795,
            description: 'Classic noseriding style',
            sizeRange: '9\'0" - 10\'0"',
            skillLevel: 'All skill levels',
            finSetups: ['Single', '2+1']
        }
    ];

    res.json({
        success: true,
        data: boards
    });
});

// Serve the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Handle 404
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Route not found'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`WaveShaper server running on http://localhost:${PORT}`);
    console.log('API Endpoints:');
    console.log('  GET  /api/health   - Health check');
    console.log('  POST /api/contact  - Submit contact form');
    console.log('  GET  /api/contacts - List all submissions');
    console.log('  GET  /api/boards   - Get board types');
});
