const { DataTypes } = require('sequelize');
const sequelize = require('../config/db.config');

const Joke = sequelize.define('Joke', {
  question: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: "La question ne peut pas être vide" },
      len: { args: [5, 255], msg: "La question doit faire entre 5 et 255 caractères" }
    }
  },
  answer: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: {
      notEmpty: { msg: "La réponse ne peut pas être vide" }
    }
  }
});

module.exports = Joke;