/**
 * @param {import('knex').Knex} knex
 */
exports.up = async (knex) => {
  await knex.schema.createTable('tasks', (t) => {
    t.increments('id').primary();
    t.string('title', 500).notNullable();
    t.text('description');
    t.string('status', 20).notNullable().defaultTo('todo');
    t.integer('board_id').unsigned().notNullable()
      .references('id').inTable('boards').onDelete('CASCADE');
    t.integer('assignee_id').unsigned()
      .references('id').inTable('users').onDelete('SET NULL');
    t.integer('position').notNullable().defaultTo(0);
    t.timestamp('created_at').defaultTo(knex.fn.now()).notNullable();
    t.timestamp('updated_at').defaultTo(knex.fn.now()).notNullable();

    t.index('board_id');
    t.index('assignee_id');
    t.index('status');
  });
};

exports.down = async (knex) => {
  await knex.schema.dropTableIfExists('tasks');
};
