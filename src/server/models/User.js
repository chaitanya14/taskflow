const { Model } = require('objection');

class User extends Model {
  static get tableName() {
    return 'users';
  }

  static get idColumn() {
    return 'id';
  }

  static get jsonSchema() {
    return {
      type: 'object',
      required: ['email'],
      properties: {
        id: { type: 'integer' },
        email: { type: 'string', format: 'email' },
        password_hash: { type: ['string', 'null'] },
        name: { type: ['string', 'null'] },
        created_at: { type: 'string' },
        updated_at: { type: 'string' },
      },
    };
  }

  /** Strip sensitive fields when serializing to JSON */
  $formatJson(json) {
    json = super.$formatJson(json);
    delete json.password_hash;
    return json;
  }

  $beforeInsert() {
    this.created_at = new Date().toISOString();
    this.updated_at = new Date().toISOString();
  }

  $beforeUpdate() {
    this.updated_at = new Date().toISOString();
  }

  // ---- Relations (will grow as we add boards/tasks) ----
  static get relationMappings() {
    const Board = require('./Board');
    return {
      boards: {
        relation: Model.HasManyRelation,
        modelClass: Board,
        join: { from: 'users.id', to: 'boards.owner_id' },
      },
    };
  }
}

module.exports = User;
