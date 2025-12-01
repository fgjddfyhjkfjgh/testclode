const { db } = require('../config/database');

class Product {
  static create(data) {
    const stmt = db.prepare(`
      INSERT INTO products (name, slug, description, price, category, features, image_url, available)
      VALUES (@name, @slug, @description, @price, @category, @features, @image_url, @available)
    `);

    const result = stmt.run({
      name: data.name,
      slug: data.slug,
      description: data.description || null,
      price: data.price,
      category: data.category,
      features: JSON.stringify(data.features || []),
      image_url: data.imageUrl || null,
      available: data.available !== false ? 1 : 0
    });

    return this.findById(result.lastInsertRowid);
  }

  static findById(id) {
    const stmt = db.prepare('SELECT * FROM products WHERE id = ?');
    const product = stmt.get(id);
    return product ? this.parseProduct(product) : null;
  }

  static findBySlug(slug) {
    const stmt = db.prepare('SELECT * FROM products WHERE slug = ?');
    const product = stmt.get(slug);
    return product ? this.parseProduct(product) : null;
  }

  static findAll(options = {}) {
    const { category, available, limit = 50, offset = 0 } = options;

    let query = 'SELECT * FROM products WHERE 1=1';
    const params = [];

    if (category) {
      query += ' AND category = ?';
      params.push(category);
    }

    if (available !== undefined) {
      query += ' AND available = ?';
      params.push(available ? 1 : 0);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const stmt = db.prepare(query);
    const products = stmt.all(...params);
    return products.map(p => this.parseProduct(p));
  }

  static update(id, data) {
    const fields = [];
    const params = {};

    if (data.name !== undefined) {
      fields.push('name = @name');
      params.name = data.name;
    }
    if (data.slug !== undefined) {
      fields.push('slug = @slug');
      params.slug = data.slug;
    }
    if (data.description !== undefined) {
      fields.push('description = @description');
      params.description = data.description;
    }
    if (data.price !== undefined) {
      fields.push('price = @price');
      params.price = data.price;
    }
    if (data.category !== undefined) {
      fields.push('category = @category');
      params.category = data.category;
    }
    if (data.features !== undefined) {
      fields.push('features = @features');
      params.features = JSON.stringify(data.features);
    }
    if (data.imageUrl !== undefined) {
      fields.push('image_url = @image_url');
      params.image_url = data.imageUrl;
    }
    if (data.available !== undefined) {
      fields.push('available = @available');
      params.available = data.available ? 1 : 0;
    }

    if (fields.length === 0) return this.findById(id);

    params.id = id;
    const stmt = db.prepare(`UPDATE products SET ${fields.join(', ')} WHERE id = @id`);
    stmt.run(params);

    return this.findById(id);
  }

  static delete(id) {
    const stmt = db.prepare('DELETE FROM products WHERE id = ?');
    return stmt.run(id);
  }

  static getCategories() {
    const stmt = db.prepare('SELECT DISTINCT category FROM products ORDER BY category');
    return stmt.all().map(row => row.category);
  }

  static parseProduct(product) {
    return {
      ...product,
      features: product.features ? JSON.parse(product.features) : [],
      available: product.available === 1
    };
  }
}

module.exports = Product;
