const validator = require('validator');

const validateUrl = (url) => {
  if (!url || typeof url !== 'string') {
    throw new Error('URL không được để trống');
  }
  if (!validator.isURL(url, {
    require_protocol: true,
    require_valid_protocol: true,
    protocols: ['http', 'https']
  })) {
    throw new Error('URL không hợp lệ. Phải bắt đầu bằng http:// hoặc https://');
  }
  return true;
};

module.exports = validateUrl;