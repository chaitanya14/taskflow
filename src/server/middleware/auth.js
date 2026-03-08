const jwt = require('jsonwebtoken');
const config = require('../config');
const { envelope, ERROR_CODE } = require('../../shared/constants');

/**
 * Middleware: require a valid Bearer token.
 * Sets req.user = { id, email } on success.
 */
function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json(envelope(null, {
      code: ERROR_CODE.UNAUTHORIZED,
      message: 'Missing or invalid Authorization header',
    }));
  }

  const token = header.slice(7);
  try {
    const payload = jwt.verify(token, config.jwt.secret);
    req.user = { id: payload.sub, email: payload.email };
    next();
  } catch (err) {
    const code = err.name === 'TokenExpiredError' ? 'TOKEN_EXPIRED' : ERROR_CODE.UNAUTHORIZED;
    return res.status(401).json(envelope(null, {
      code,
      message: 'Invalid or expired token',
    }));
  }
}

module.exports = { requireAuth };
