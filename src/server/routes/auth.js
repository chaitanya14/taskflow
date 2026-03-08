const { Router } = require('express');
const authService = require('../services/authService');
const { requireAuth } = require('../middleware/auth');
const { validate } = require('../middleware/validate');
const { envelope, ERROR_CODE } = require('../../shared/constants');
const { isValidEmail, isValidPassword } = require('../../shared/validators');

const router = Router();

// ---------- Validation schemas ----------

const registerSchema = {
  body: {
    email: (v) => (!isValidEmail(v) ? 'Valid email is required' : null),
    password: (v) => (!isValidPassword(v) ? 'Password must be at least 8 characters' : null),
  },
};

const loginSchema = {
  body: {
    email: (v) => (!isValidEmail(v) ? 'Valid email is required' : null),
    password: (v) => (!v ? 'Password is required' : null),
  },
};

// ---------- POST /api/auth/register ----------
router.post('/register', validate(registerSchema), async (req, res, next) => {
  try {
    const { email, password, name } = req.body;
    const result = await authService.register({ email, password, name });
    res.status(201).json(envelope(result));
  } catch (err) {
    next(err); // 23505 (duplicate email) → errorHandler returns 409
  }
});

// ---------- POST /api/auth/login ----------
router.post('/login', validate(loginSchema), async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const result = await authService.login({ email, password });
    if (!result) {
      return res.status(401).json(envelope(null, {
        code: ERROR_CODE.UNAUTHORIZED,
        message: 'Invalid email or password',
      }));
    }
    res.json(envelope(result));
  } catch (err) {
    next(err);
  }
});

// ---------- POST /api/auth/refresh ----------
router.post('/refresh', async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) {
    return res.status(400).json(envelope(null, {
      code: ERROR_CODE.VALIDATION,
      message: 'refreshToken is required',
    }));
  }

  const tokens = authService.refreshTokens(refreshToken);
  if (!tokens) {
    return res.status(401).json(envelope(null, {
      code: 'REFRESH_INVALID',
      message: 'Invalid or expired refresh token',
    }));
  }
  res.json(envelope(tokens));
});

// ---------- GET /api/auth/me ----------
router.get('/me', requireAuth, async (req, res, next) => {
  try {
    const user = await authService.getProfile(req.user.id);
    if (!user) {
      return res.status(404).json(envelope(null, {
        code: ERROR_CODE.NOT_FOUND,
        message: 'User not found',
      }));
    }
    res.json(envelope(user));
  } catch (err) {
    next(err);
  }
});

module.exports = router;
