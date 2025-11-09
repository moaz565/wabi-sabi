const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./perfumes.db');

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
  const stmt = db.prepare('INSERT INTO products (name, description, haiku, image, quantity) VALUES (?, ?, ?, ?, ?)');
  products.forEach(product => {
    stmt.run(product.name, product.description, product.haiku, product.image, product.quantity);
  });
  stmt.finalize();
  console.log('Products seeded successfully.');
});

db.close();
