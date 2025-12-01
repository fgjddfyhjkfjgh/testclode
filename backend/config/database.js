const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'data', 'waveshaper.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

// Create tables
function initializeDatabase() {
  // Contacts table - for form submissions
  db.exec(`
    CREATE TABLE IF NOT EXISTS contacts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      board_style TEXT,
      experience TEXT,
      message TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      status TEXT DEFAULT 'pending'
    )
  `);

  // Products table - for surfboards
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      category TEXT NOT NULL,
      features TEXT,
      image_url TEXT,
      available INTEGER DEFAULT 1,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Seed initial products if table is empty
  const count = db.prepare('SELECT COUNT(*) as count FROM products').get();
  if (count.count === 0) {
    seedProducts();
  }

  console.log('Database initialized successfully');
}

function seedProducts() {
  const products = [
    {
      name: 'Shortboard',
      slug: 'shortboard',
      description: 'High-performance board for experienced surfers. Perfect for quick turns and aggressive maneuvers in powerful waves.',
      price: 650,
      category: 'performance',
      features: JSON.stringify(['5\'6" - 6\'4" length', 'Thruster fin setup', 'High rocker', 'Thin rails']),
      image_url: '/images/shortboard.jpg'
    },
    {
      name: 'Fish',
      slug: 'fish',
      description: 'Versatile retro-inspired board. Great for smaller waves and adds fun to any session with its unique glide.',
      price: 595,
      category: 'versatile',
      features: JSON.stringify(['5\'4" - 6\'0" length', 'Twin or quad fin', 'Swallowtail', 'Extra volume']),
      image_url: '/images/fish.jpg'
    },
    {
      name: 'Longboard',
      slug: 'longboard',
      description: 'Classic style for smooth, flowing rides. Ideal for nose riding and traditional surfing on all wave types.',
      price: 795,
      category: 'classic',
      features: JSON.stringify(['9\'0" - 10\'0" length', 'Single or 2+1 fin', 'Round nose', 'Heavy glass']),
      image_url: '/images/longboard.jpg'
    },
    {
      name: 'Funboard',
      slug: 'funboard',
      description: 'The perfect middle ground between shortboard and longboard. Great for beginners and intermediates.',
      price: 575,
      category: 'beginner',
      features: JSON.stringify(['7\'0" - 8\'0" length', 'Thruster fin setup', 'Rounded outline', 'Forgiving rails']),
      image_url: '/images/funboard.jpg'
    },
    {
      name: 'Gun',
      slug: 'gun',
      description: 'Built for big wave surfing. Designed to paddle into and handle powerful, overhead waves.',
      price: 895,
      category: 'performance',
      features: JSON.stringify(['7\'0" - 10\'0" length', 'Pin tail', 'Pulled-in nose', 'Extra thickness']),
      image_url: '/images/gun.jpg'
    },
    {
      name: 'Hybrid',
      slug: 'hybrid',
      description: 'Combines the best features of multiple board styles. Perfect for surfers who want one board for all conditions.',
      price: 625,
      category: 'versatile',
      features: JSON.stringify(['5\'8" - 6\'6" length', 'Five fin option', 'Medium rocker', 'Blended rails']),
      image_url: '/images/hybrid.jpg'
    }
  ];

  const insert = db.prepare(`
    INSERT INTO products (name, slug, description, price, category, features, image_url)
    VALUES (@name, @slug, @description, @price, @category, @features, @image_url)
  `);

  const insertMany = db.transaction((items) => {
    for (const item of items) {
      insert.run(item);
    }
  });

  insertMany(products);
  console.log('Products seeded successfully');
}

module.exports = { db, initializeDatabase };
