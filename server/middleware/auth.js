const auth = (req, res, next) => {
  const adminPassword = req.headers['x-admin-password'];

  if (!adminPassword) {
    const err = new Error('Admin password required');
    err.statusCode = 401;
    throw err;
  }

  if (adminPassword !== process.env.ADMIN_PASSWORD) {
    const err = new Error('Invalid admin password');
    err.statusCode = 401;
    throw err;
  }

  next();
};

module.exports = auth;
