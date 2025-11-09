const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const db = new sqlite3.Database('./perfumes.db');
const saltRounds = 10;

const adminUsername = 'admin';
const adminPassword = 'temporary_password'; // Change this after first login

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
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

  bcrypt.hash(adminPassword, saltRounds, (err, hash) => {
    if (err) {
      console.error('Error hashing password:', err);
      db.close();
      return;
    }
    db.run('INSERT INTO users (username, password, isAdmin) VALUES (?, ?, ?)', [adminUsername, hash, 1], function(err) {
      if (err) {
        if (err.code === 'SQLITE_CONSTRAINT') {
          console.log(`Admin user '${adminUsername}' already exists.`);
        } else {
          console.error('Error creating admin user:', err.message);
        }
      } else {
        console.log(`Admin user '${adminUsername}' created successfully.`);
        console.log(`Password: ${adminPassword}`);
      }
      db.close();
    });
  });
});
