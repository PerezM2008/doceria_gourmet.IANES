// Update with your config settings.

/**
 * @type { Object.<string, import("knex").Knex.Config> }
 */
module.exports = {
  development: {
    client: 'mysql2',
    connection: {
      user: 'root',
      password: 'bcd127',
      database: 'ianes_doceria',
      port: 3306,
      ssl: {
        rejectUnauthorized: false
      }
    },
    migrations: {
      directory: './migrations'
    },
    seeds: {
      directory: './seeds'
    }
  }
};