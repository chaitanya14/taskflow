/**
 * @param {import('knex').Knex} knex
 */
exports.up = async (knex) => {
  await knex.schema.createTable('boards', (t) => {
    t.increments('id').primary();
    t.string('name', 255).notNullable();
    t.integer('owner_id').unsigned().notNullable()
      .references('id').inTable('users').onDelete('CASCADE');
    t.timestamp('created_at').defaultTo(knex.fn.now()).notNullable();

    t.index('owner_id');
  });
};

exports.down = async (knex) => {
  await knex.schema.dropTableIfExists('boards');
};
