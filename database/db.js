// database/db.js

// 1. Importa as configurações
const configuration = require('../knexfile.js'); 

// 2. Criamos uma variável para segurar a configuração correta
// Se existir a chave development, usamos ela. Se não, usamos o objeto direto.
const configToUse = configuration.development || configuration;

// 3. Inicializa o knex
const knex = require('knex')(configToUse);

// 4. Exporta a conexão
module.exports = knex;