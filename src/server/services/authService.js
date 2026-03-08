const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const config = require('../config');

const SALT_ROUNDS = 12;

/**
 * Register a new user.
 * @returns {Promise<{user: object, accessToken: string, refreshToken: string}>}
 */
async function register({ email, password, name }) {
  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await User.query().insert({
    email: email.toLowerCase().trim(),
    password_hash: passwordHash,
    name: name || null,
  });
  const tokens = generateTokens(user);
  return { user, ...tokens };
}

/**
 * Login with email + password.
 */
async function login({ email, password }) {
  const user = await User.query()
    .findOne({ email: email.toLowerCase().trim() });

  if (!user || !user.password_hash) {
    return null; // generic "not found" — don't leak which field failed
  }

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) return null;

  const tokens = generateTokens(user);
  return { user, ...tokens };
}

/**
 * Get user profile by id.
 */
async function getProfile(userId) {
  return User.query().findById(userId);
}

/**
 * Generate access + refresh tokens.
 */
function generateTokens(user) {
  const payload = { sub: user.id, email: user.email };

  const accessToken = jwt.sign(payload, config.jwt.secret, {
    expiresIn: config.jwt.accessExpires,
  });

  const refreshToken = jwt.sign({ ...payload, type: 'refresh' }, config.jwt.secret, {
    expiresIn: config.jwt.refreshExpires,
  });

  return { accessToken, refreshToken };
}

/**
 * Verify a refresh token and issue new pair.
 */
function refreshTokens(token) {
  try {
    const payload = jwt.verify(token, config.jwt.secret);
    if (payload.type !== 'refresh') return null;

    const newPayload = { sub: payload.sub, email: payload.email };
    const accessToken = jwt.sign(newPayload, config.jwt.secret, {
      expiresIn: config.jwt.accessExpires,
    });
    const refreshToken = jwt.sign({ ...newPayload, type: 'refresh' }, config.jwt.secret, {
      expiresIn: config.jwt.refreshExpires,
    });
    return { accessToken, refreshToken };
  } catch {
    return null;
  }
}

module.exports = { register, login, getProfile, generateTokens, refreshTokens };
