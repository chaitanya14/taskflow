const { envelope, ERROR_CODE } = require('../../shared/constants');

/**
 * Creates validation middleware from a schema definition.
 *
 * schema = {
 *   body:   { fieldName: validatorFn, ... },
 *   params: { fieldName: validatorFn, ... },
 *   query:  { fieldName: validatorFn, ... },
 * }
 *
 * Each validatorFn receives (value) and returns null if valid, or an error string.
 */
function validate(schema) {
  return (req, res, next) => {
    const errors = [];

    for (const [source, fields] of Object.entries(schema)) {
      const data = req[source] || {};
      for (const [field, validatorFn] of Object.entries(fields)) {
        const err = validatorFn(data[field]);
        if (err) {
          errors.push({ field: `${source}.${field}`, message: err });
        }
      }
    }

    if (errors.length > 0) {
      return res.status(400).json(envelope(null, {
        code: ERROR_CODE.VALIDATION,
        message: 'Validation failed',
        fields: errors,
      }));
    }

    next();
  };
}

module.exports = { validate };
