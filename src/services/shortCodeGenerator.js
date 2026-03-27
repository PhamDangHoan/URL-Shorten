const Url = require('../models/Url');

const generateShortCode = async (length = 6) => {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let shortCode;
  let isUnique = false;

  while (!isUnique) {
    shortCode = '';
    for (let i = 0; i < length; i++) {
      shortCode += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    const existing = await Url.findOne({ shortCode });
    if (!existing) isUnique = true;
  }
  return shortCode;
};

module.exports = generateShortCode;