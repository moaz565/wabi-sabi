const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./perfumes.db', (err) => {
  if (err) {
    console.error(err.message);
  }
  console.log('Connected to the perfumes database.');
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    email TEXT UNIQUE,
    password TEXT,
    isAdmin INTEGER DEFAULT 0
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    description TEXT,
    haiku TEXT,
    image TEXT,
    quantity INTEGER
  )`);
});

module.exports = db;
