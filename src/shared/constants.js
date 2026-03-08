/** Task status values */
const TASK_STATUS = {
  TODO: 'todo',
  IN_PROGRESS: 'in_progress',
  IN_REVIEW: 'in_review',
  DONE: 'done',
};

/** Board roles */
const BOARD_ROLE = {
  OWNER: 'owner',
  ADMIN: 'admin',
  MEMBER: 'member',
  VIEWER: 'viewer',
};

/** API response envelope helper */
function envelope(data = null, error = null, meta = null) {
  return { data, error, meta };
}

/** Standard error codes */
const ERROR_CODE = {
  VALIDATION: 'VALIDATION_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  CONFLICT: 'CONFLICT',
  RATE_LIMITED: 'RATE_LIMITED',
  INTERNAL: 'INTERNAL_ERROR',
};

module.exports = { TASK_STATUS, BOARD_ROLE, envelope, ERROR_CODE };
