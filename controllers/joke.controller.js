const Joke = require('../models/joke.model');
const { Sequelize } = require('sequelize');

// 1. Ajouter une blague (via Postman)
exports.createJoke = async (req, res) => {
  try {
    const newJoke = await Joke.create(req.body);
    res.status(201).json(newJoke);
  } catch (error) {
    // Si c'est une erreur de validation Sequelize
    if (error.name === 'SequelizeValidationError') {
      return res.status(400).json({ error: error.errors.map(e => e.message) });
    }
    res.status(500).json({ error: "Erreur lors de la création" });
  }
};

// 2. Consulter toutes les blagues
exports.getAllJokes = async (req, res) => {
  try {
    const jokes = await Joke.findAll();
    res.json(jokes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 3. Consulter une blague par son ID
exports.getJokeById = async (req, res) => {
  try {
    const joke = await Joke.findByPk(req.params.id);
    if (!joke) return res.status(404).json({ message: "Blague non trouvée" });
    res.json(joke);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// 4. Consulter une blague aléatoire
exports.getRandomJoke = async (req, res) => {
  try {
    // RANDOM() est spécifique à SQLite
    const joke = await Joke.findOne({ order: Sequelize.literal('RANDOM()') });
    res.json(joke);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Supprimer une blague par son ID
exports.deleteJoke = async (req, res) => {
  try {
    const deleted = await Joke.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      res.status(200).json({ message: "Blague supprimée avec succès" });
    } else {
      res.status(404).json({ message: "Blague non trouvée" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};