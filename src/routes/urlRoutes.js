const express = require('express');
const { shortenUrl, getStats, getUserUrls, deleteUrl } = require('../controllers/urlController');
const { protect, requireAuth } = require('../middlewares/auth');
const shortenLimiter = require('../middlewares/rateLimit');

const router = express.Router();

router.post('/shorten', protect, shortenLimiter, shortenUrl);
router.get('/urls/:shortCode/stats', getStats);
router.get('/urls', protect, requireAuth, getUserUrls);
router.delete('/urls/:shortCode', protect, requireAuth, deleteUrl);

module.exports = router;