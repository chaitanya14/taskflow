const Knex = require('knex');
const { Model } = require('objection');
const knexConfig = require('../../knexfile');
const config = require('./config');

const env = config.env === 'production' ? 'production' : 'development';
const knex = Knex(knexConfig[env]);

// Bind Objection.js models to this knex instance
Model.knex(knex);

module.exports = knex;
