const { envelope, ERROR_CODE } = require('../../shared/constants');

/**
 * Global error handler — always returns the standard envelope.
 */
function errorHandler(err, _req, res, _next) {
  // Objection.js / Knex known errors
  if (err.statusCode) {
    return res.status(err.statusCode).json(envelope(null, {
      code: err.code || ERROR_CODE.INTERNAL,
      message: err.message,
    }));
  }

  // Duplicate key (PostgreSQL 23505)
  if (err.code === '23505') {
    return res.status(409).json(envelope(null, {
      code: ERROR_CODE.CONFLICT,
      message: 'Resource already exists',
    }));
  }

  // Foreign key violation (23503)
  if (err.code === '23503') {
    return res.status(400).json(envelope(null, {
      code: ERROR_CODE.VALIDATION,
      message: 'Referenced resource does not exist',
    }));
  }

  console.error('Unhandled error:', err);
  const status = err.status || 500;
  res.status(status).json(envelope(null, {
    code: ERROR_CODE.INTERNAL,
    message: process.env.NODE_ENV === 'production' ? 'Internal server error' : err.message,
  }));
}

module.exports = { errorHandler };
