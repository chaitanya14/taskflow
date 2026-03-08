const Task = require('../models/Task');

/**
 * List tasks with optional filters.
 */
async function list({ boardId, status, assigneeId, page = 1, perPage = 50 }) {
  const query = Task.query().orderBy('position', 'asc');

  if (boardId) query.where('board_id', boardId);
  if (status) query.where('status', status);
  if (assigneeId) query.where('assignee_id', assigneeId);

  return query.page(page - 1, perPage);
}

/**
 * Get a single task by id.
 */
async function getById(id) {
  return Task.query().findById(id).withGraphFetched('assignee');
}

/**
 * Create a task.
 */
async function create(data) {
  return Task.query().insert(data).returning('*');
}

/**
 * Update a task (partial).
 */
async function update(id, data) {
  return Task.query().patchAndFetchById(id, data);
}

/**
 * Delete a task.
 */
async function remove(id) {
  return Task.query().deleteById(id);
}

module.exports = { list, getById, create, update, remove };
