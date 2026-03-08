/**
 * Shared validation helpers — usable by both server and (future) client.
 * Intentionally zero dependencies.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidEmail(email) {
  return typeof email === 'string' && EMAIL_RE.test(email);
}

function isValidPassword(password) {
  return typeof password === 'string' && password.length >= 8;
}

function isValidTaskStatus(status) {
  return ['todo', 'in_progress', 'in_review', 'done'].includes(status);
}

module.exports = { isValidEmail, isValidPassword, isValidTaskStatus };
