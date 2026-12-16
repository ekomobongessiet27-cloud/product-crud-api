const express = require('express');
const app = express();
const PORT = 3000;

// To read JSON body
app.use(express.json());

// In-memory storage for products
let products = [];
let nextId = 1;

// 1. CREATE product
// POST /api/products
app.post('/api/products', (req, res) => {
  const { name, price, description } = req.body;

  if (!name || !price) {
    return res.status(400).json({ message: 'name and price are required' });
  }

  const newProduct = {
    id: nextId++,
    name,
    price,
    description: description || ''
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

// 2. GET ALL products
// GET /api/products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// 3. GET product by ID
// GET /api/products/:id
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});

// 4. UPDATE product
// PUT /api/products/:id
app.put('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }

  const { name, price, description } = req.body;
  if (name) product.name = name;
  if (price) product.price = price;
  if (description) product.description = description;

  res.json(product);
});

// 5. DELETE product
// DELETE /api/products/:id
app.delete('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) {
    return res.status(404).json({ message: 'Product not found' });
  }

  products.splice(index, 1);
  res.json({ message: 'Product deleted successfully' });
});

app.get('/', (req, res) => {
  res.send('Product CRUD API is running');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});