const rateLimit = require('express-rate-limit');

const shortenLimiter = rateLimit({
  windowMs: 60 * 1000,        // 1 phút
  max: 100,                   // 100 request/IP/phút
  message: { error: 'Quá nhiều yêu cầu. Vui lòng thử lại sau 1 phút.' },
  standardHeaders: true,
  legacyHeaders: false,
});

module.exports = shortenLimiter;