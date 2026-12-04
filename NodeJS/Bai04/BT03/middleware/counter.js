let requestCount = 0;

function counter(req, res, next) {
  requestCount++;
  console.log(`Tong so yeu cau: ${requestCount}`);
  next();
}

counter.getCount = () => requestCount;

module.exports = counter;
