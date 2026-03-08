const { Model } = require('objection');

class Task extends Model {
  static get tableName() {
    return 'tasks';
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['title', 'board_id'],
      properties: {
        id: { type: 'integer' },
        title: { type: 'string', minLength: 1, maxLength: 500 },
        description: { type: ['string', 'null'] },
        status: { type: 'string', enum: ['todo', 'in_progress', 'in_review', 'done'] },
        board_id: { type: 'integer' },
        assignee_id: { type: ['integer', 'null'] },
        position: { type: 'integer' },
        created_at: { type: 'string' },
        updated_at: { type: 'string' },
      },
    };
  }

  $beforeInsert() {
    this.created_at = new Date().toISOString();
    this.updated_at = new Date().toISOString();
    if (!this.status) this.status = 'todo';
    if (this.position == null) this.position = 0;
  }

  $beforeUpdate() {
    this.updated_at = new Date().toISOString();
  }

  static get relationMappings() {
    const Board = require('./Board');
    const User = require('./User');
    return {
      board: {
        relation: Model.BelongsToOneRelation,
        modelClass: Board,
        join: { from: 'tasks.board_id', to: 'boards.id' },
      },
      assignee: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: { from: 'tasks.assignee_id', to: 'users.id' },
      },
    };
  }
}

module.exports = Task;
