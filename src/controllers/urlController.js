const Url = require('../models/Url');
const validateUrl = require('../services/urlValidator');
const generateShortCode = require('../services/shortCodeGenerator');

const shortenUrl = async (req, res, next) => {
  try {
    const { originalUrl } = req.body;
    validateUrl(originalUrl);

    const shortCode = await generateShortCode();
    const newUrl = await Url.create({
      originalUrl,
      shortCode,
      userId: req.user ? req.user._id : null
    });

    const baseUrl = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;
    res.status(201).json({ shortUrl: `${baseUrl}/${shortCode}` });
  } catch (error) {
    next(error);
  }
};

const redirectToOriginal = async (req, res, next) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.shortCode });
    if (!url) return res.status(404).json({ error: 'Link ngắn không tồn tại' });

    url.clicks += 1;
    await url.save();

    res.redirect(301, url.originalUrl);
  } catch (error) {
    next(error);
  }
};

const getStats = async (req, res, next) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.shortCode })
      .select('originalUrl shortCode clicks createdAt');
    if (!url) return res.status(404).json({ error: 'Link không tồn tại' });

    res.json(url);
  } catch (error) {
    next(error);
  }
};

const getUserUrls = async (req, res, next) => {
  try {
    const urls = await Url.find({ userId: req.user._id })
      .select('originalUrl shortCode clicks createdAt');
    res.json(urls);
  } catch (error) {
    next(error);
  }
};

const deleteUrl = async (req, res, next) => {
  try {
    const url = await Url.findOne({ shortCode: req.params.shortCode });
    if (!url) return res.status(404).json({ error: 'Link không tồn tại' });

    if (!url.userId || !url.userId.equals(req.user._id)) {
      return res.status(403).json({ error: 'Bạn không có quyền xóa link này' });
    }

    await Url.deleteOne({ _id: url._id });
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  shortenUrl,
  redirectToOriginal,
  getStats,
  getUserUrls,
  deleteUrl
};