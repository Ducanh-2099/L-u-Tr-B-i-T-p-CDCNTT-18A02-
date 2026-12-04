const express = require('express');
const logger = require('./middleware/logger');
const counter = require('./middleware/counter');

const app = express();
const PORT = process.env.PORT || 3000;
const ACCESS_CODE = process.env.ACCESS_CODE || '123456';

app.use(logger);
app.use(counter);

app.get('/', (req, res) => {
  res.status(200).send('Welcome to MiddlewareApp!');
});

app.get('/news', (req, res) => {
  res.status(200).send('Danh sach tin tuc');
});

function checkAdmin(req, res, next) {
  if (req.query.code !== ACCESS_CODE) {
    return res.status(403).send('403 - Ban khong co quyen truy cap!');
  }

  next();
}

app.get('/admin', checkAdmin, (req, res) => {
  res.status(200).send('Chao mung den trang quan tri!');
});

app.get('/stats', (req, res) => {
  res.status(200).send(
    `Tong so yeu cau den may chu: ${counter.getCount()}`
  );
});

app.use((req, res) => {
  res.status(404).send('404 - Khong tim thay trang!');
});

app.listen(PORT, () => {
  console.log(`Server dang chay tai http://localhost:${PORT}`);
});
