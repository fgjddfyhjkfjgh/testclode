# WaveShaper Backend API

Backend API for WaveShaper Custom Surfboards landing page.

## Tech Stack

- **Node.js** - Runtime environment
- **Express** - Web framework
- **SQLite** (better-sqlite3) - Database
- **express-validator** - Input validation

## Quick Start

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start the server
npm start
```

The server will start on `http://localhost:3000`

## API Endpoints

### Health Check
- `GET /api/health` - Check API status
- `GET /api` - View API documentation

### Contacts (Form Submissions)
- `POST /api/contacts` - Submit contact form
- `GET /api/contacts` - List all contacts
- `GET /api/contacts/:id` - Get contact by ID
- `PATCH /api/contacts/:id/status` - Update contact status
- `DELETE /api/contacts/:id` - Delete contact

### Products (Surfboards)
- `GET /api/products` - List all products
- `GET /api/products/categories` - Get all categories
- `GET /api/products/:idOrSlug` - Get product by ID or slug
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

## Example API Requests

### Submit Contact Form
```bash
curl -X POST http://localhost:3000/api/contacts \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "boardStyle": "shortboard",
    "experience": "intermediate",
    "message": "Looking for a custom board"
  }'
```

### Get All Products
```bash
curl http://localhost:3000/api/products
```

### Get Product by Slug
```bash
curl http://localhost:3000/api/products/shortboard
```

## Database

The SQLite database is automatically created at `backend/data/waveshaper.db` when the server starts. Initial product data is seeded automatically.

## Project Structure

```
backend/
├── config/
│   └── database.js    # Database configuration and initialization
├── models/
│   ├── Contact.js     # Contact form model
│   └── Product.js     # Product/surfboard model
├── routes/
│   ├── contacts.js    # Contact API routes
│   └── products.js    # Product API routes
├── data/              # SQLite database storage
├── server.js          # Main server file
└── package.json       # Dependencies
```
