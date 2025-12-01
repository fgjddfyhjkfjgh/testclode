const { db } = require('../config/database');

class Contact {
  static create(data) {
    const stmt = db.prepare(`
      INSERT INTO contacts (name, email, board_style, experience, message)
      VALUES (@name, @email, @board_style, @experience, @message)
    `);

    const result = stmt.run({
      name: data.name,
      email: data.email,
      board_style: data.boardStyle || null,
      experience: data.experience || null,
      message: data.message || null
    });

    return this.findById(result.lastInsertRowid);
  }

  static findById(id) {
    const stmt = db.prepare('SELECT * FROM contacts WHERE id = ?');
    return stmt.get(id);
  }

  static findAll(options = {}) {
    const { limit = 50, offset = 0, status } = options;

    let query = 'SELECT * FROM contacts';
    const params = [];

    if (status) {
      query += ' WHERE status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const stmt = db.prepare(query);
    return stmt.all(...params);
  }

  static updateStatus(id, status) {
    const stmt = db.prepare('UPDATE contacts SET status = ? WHERE id = ?');
    stmt.run(status, id);
    return this.findById(id);
  }

  static delete(id) {
    const stmt = db.prepare('DELETE FROM contacts WHERE id = ?');
    return stmt.run(id);
  }

  static count() {
    const stmt = db.prepare('SELECT COUNT(*) as total FROM contacts');
    return stmt.get().total;
  }
}

module.exports = Contact;
