const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const db = new sqlite3.Database('./perfumes.db');
const saltRounds = 10;

const adminUsername = 'admin';
const adminPassword = 'temporary_password'; // Change this after first login

const products = [
  {
    name: 'Silence',
    description: 'White tea, dry sandalwood',
    haiku: 'Steam whispers silence\\nporcelain cracks hold stories\\ntea leaves drift downward',
    image: 'resources/silence-porcelain.png',
    quantity: 10
  },
  {
    name: 'Shadow',
    description: 'Cool moss, rain-soaked air',
    haiku: 'Dew clings to darkness\\nstone remembers every step\\nmoss grows in silence',
    image: 'resources/shadow-stone.png',
    quantity: 10
  },
  {
    name: 'Stillness',
    description: 'Warm slate, temple incense',
    haiku: 'Stone Buddha sits still\\nbamboo shadows dance slowly\\nincense fades to peace',
    image: 'resources/stillness-statue.png',
    quantity: 10
  }
];

db.serialize(() => {
  // Create users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE,
    email TEXT UNIQUE,
    password TEXT,
    isAdmin INTEGER DEFAULT 0
  )`);

  // Create products table
  db.run(`CREATE TABLE IF NOT EXISTS products (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    description TEXT,
    haiku TEXT,
    image TEXT,
    quantity INTEGER
  )`);

  // Create admin user
  bcrypt.hash(adminPassword, saltRounds, (err, hash) => {
    if (err) {
      console.error('Error hashing password:', err);
      return;
    }
    db.run('INSERT OR IGNORE INTO users (username, password, isAdmin) VALUES (?, ?, ?)', [adminUsername, hash, 1], (err) => {
        if (err) {
            console.error('Error creating admin user:', err.message);
        } else {
            console.log('Admin user created or already exists.');
        }
    });
  });

  // Seed products
  const stmt = db.prepare('INSERT OR IGNORE INTO products (name, description, haiku, image, quantity) VALUES (?, ?, ?, ?, ?)');
  products.forEach(product => {
    stmt.run(product.name, product.description, product.haiku, product.image, product.quantity);
  });
  stmt.finalize((err) => {
      if (err) {
          console.error('Error seeding products:', err.message);
      } else {
          console.log('Products seeded or already exist.');
      }
  });
});

db.close();
