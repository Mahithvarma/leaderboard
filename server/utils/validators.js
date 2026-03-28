const validateMongoId = (id) => {
  const mongoIdRegex = /^[0-9a-fA-F]{24}$/;
  return mongoIdRegex.test(id);
};

const validateColor = (color) => {
  const colorRegex = /^#[0-9A-F]{6}$/i;
  return colorRegex.test(color);
};

const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

module.exports = {
  validateMongoId,
  validateColor,
  validateEmail,
};
