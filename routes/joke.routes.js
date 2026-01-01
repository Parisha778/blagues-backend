const express = require('express');
const router = express.Router();
const jokeController = require('../controllers/joke.controller');

// Routes simples sans Swagger pour éviter les erreurs de terminal
router.get('/', jokeController.getAllJokes);
router.get('/random', jokeController.getRandomJoke);
router.get('/:id', jokeController.getJokeById);
router.post('/', jokeController.createJoke);
router.delete('/:id', jokeController.deleteJoke);

module.exports = router;