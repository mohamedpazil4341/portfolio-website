/**
 * Simple admin authentication middleware.
 * Checks for x-admin-key header matching the ADMIN_KEY env variable.
 */
const adminAuth = (req, res, next) => {
  const adminKey = req.headers['x-admin-key'];

  if (!adminKey) {
    return res.status(401).json({
      success: false,
      error: 'Authentication required. Provide x-admin-key header.'
    });
  }

  if (adminKey !== process.env.ADMIN_KEY) {
    return res.status(403).json({
      success: false,
      error: 'Invalid admin key.'
    });
  }

  next();
};

module.exports = adminAuth;
