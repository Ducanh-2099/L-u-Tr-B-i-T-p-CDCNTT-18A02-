
const express = require('express');
const products = require('./data/products');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send('Welcome to Product API!');
});

app.get('/products', (req, res) => {
  res.json(products);
});

app.get('/products/:id', (req, res) => {
  const product = products.find(p => p.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({ message: 'Không tìm thấy sản phẩm!' });
  }

  res.json(product);
});

app.get('/search', (req, res) => {
  const name = req.query.name;

  if (!name || !name.trim()) {
    return res.status(400).json({ message: 'Vui lòng nhập tên sản phẩm!' });
  }

  const result = products.filter(p =>
    p.name.toLowerCase().includes(name.trim().toLowerCase())
  );

  res.json(result);
});

app.get('/filter', (req, res) => {
  const maxPrice = req.query.maxPrice;

  if (maxPrice === undefined || maxPrice.trim() === '' ||
      !Number.isFinite(Number(maxPrice)) || Number(maxPrice) < 0) {
    return res.status(400).json({ message: 'Giá lọc không hợp lệ!' });
  }

  const result = products.filter(p => p.price <= Number(maxPrice));

  res.json(result);
});

app.use((req, res) => {
  res.status(404).json({ message: 'Đường dẫn không tồn tại!' });
});

app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
