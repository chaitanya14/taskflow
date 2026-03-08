const Board = require('../models/Board');

/**
 * List boards for a user (owned).
 */
async function listForUser(userId) {
  return Board.query().where('owner_id', userId).orderBy('created_at', 'desc');
}

/**
 * Get a single board by id with tasks.
 */
async function getById(id) {
  return Board.query().findById(id).withGraphFetched('tasks(orderByPosition)').modifiers({
    orderByPosition: (builder) => builder.orderBy('position', 'asc'),
  });
}

/**
 * Create a board.
 */
async function create({ name, ownerId }) {
  return Board.query().insert({ name, owner_id: ownerId }).returning('*');
}

/**
 * Delete a board (cascades to tasks via DB constraint).
 */
async function remove(id) {
  return Board.query().deleteById(id);
}

module.exports = { listForUser, getById, create, remove };
