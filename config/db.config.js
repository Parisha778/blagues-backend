const { Sequelize } = require('sequelize');

// Initialisation de Sequelize avec SQLite
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: './database.sqlite', // Le fichier de BDD sera créé ici
  logging: false // Pour ne pas polluer le terminal avec les logs SQL
});

module.exports = sequelize;