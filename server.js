const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cookieParser = require('cookie-parser');
const db = require('./database.js');
const app = express();
const port = 3000;
const saltRounds = 10;
const jwtSecret = process.env.JWT_SECRET || 'a_secure_default_secret';

app.use(express.json());
app.use(cookieParser());
app.use(express.static(__dirname));

// Middleware to verify JWT and check for admin rights
const verifyAdmin = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ error: 'Access denied' });
  }
  try {
    const decoded = jwt.verify(token, jwtSecret);
    if (decoded.isAdmin) {
      req.user = decoded;
      next();
    } else {
      res.status(403).json({ error: 'Admin access required' });
    }
  } catch (err) {
    res.status(400).json({ error: 'Invalid token' });
  }
};

// User Signup
app.post('/api/signup', (req, res) => {
  const { username, email, password } = req.body;
  bcrypt.hash(password, saltRounds, (err, hash) => {
    if (err) {
      return res.status(500).json({ error: 'Error hashing password' });
    }
    db.run('INSERT INTO users (username, email, password) VALUES (?, ?, ?)', [username, email, hash], function(err) {
      if (err) {
        return res.status(400).json({ error: 'Username or email already exists' });
      }
      res.status(201).json({ message: 'User created successfully' });
    });
  });
});

// User Login
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  db.get('SELECT * FROM users WHERE username = ?', [username], (err, user) => {
    if (err || !user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }
    bcrypt.compare(password, user.password, (err, result) => {
      if (result) {
        const token = jwt.sign({ id: user.id, isAdmin: user.isAdmin }, jwtSecret, { expiresIn: '1h' });
        res.cookie('token', token, { httpOnly: true });
        res.json({ isAdmin: user.isAdmin, message: 'Logged in successfully' });
      } else {
        res.status(401).json({ error: 'Invalid credentials' });
      }
    });
  });
});

// User Logout
app.post('/api/logout', (req, res) => {
    res.cookie('token', '', { expires: new Date(0), httpOnly: true });
    res.json({ message: 'Logged out successfully' });
});

// Get all products
app.get('/api/products', (req, res) => {
  db.all('SELECT * FROM products', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: 'Error fetching products' });
    }
    res.json(rows);
  });
});

// Get a single product
app.get('/api/products/:id', (req, res) => {
  db.get('SELECT * FROM products WHERE id = ?', [req.params.id], (err, row) => {
    if (err) {
      return res.status(500).json({ error: 'Error fetching product' });
    }
    res.json(row);
  });
});

// Add a new product (admin only)
app.post('/api/products', verifyAdmin, (req, res) => {
  const { name, description, haiku, image, quantity } = req.body;
  db.run('INSERT INTO products (name, description, haiku, image, quantity) VALUES (?, ?, ?, ?, ?)',
    [name, description, haiku, image, quantity], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error adding product' });
    }
    res.status(201).json({ id: this.lastID, message: 'Product added successfully' });
  });
});

// Update product quantity (admin only)
app.put('/api/products/:id', verifyAdmin, (req, res) => {
  const { quantity } = req.body;
  db.run('UPDATE products SET quantity = ? WHERE id = ?', [quantity, req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ error: 'Error updating product' });
    }
    res.json({ message: 'Product updated successfully' });
  });
});

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
