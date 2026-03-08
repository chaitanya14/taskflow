const { Model } = require('objection');

class Board extends Model {
  static get tableName() {
    return 'boards';
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['name', 'owner_id'],
      properties: {
        id: { type: 'integer' },
        name: { type: 'string', minLength: 1, maxLength: 255 },
        owner_id: { type: 'integer' },
        created_at: { type: 'string' },
      },
    };
  }

  $beforeInsert() {
    this.created_at = new Date().toISOString();
  }

  static get relationMappings() {
    const User = require('./User');
    const Task = require('./Task');
    return {
      owner: {
        relation: Model.BelongsToOneRelation,
        modelClass: User,
        join: { from: 'boards.owner_id', to: 'users.id' },
      },
      tasks: {
        relation: Model.HasManyRelation,
        modelClass: Task,
        join: { from: 'boards.id', to: 'tasks.board_id' },
      },
    };
  }
}

module.exports = Board;
