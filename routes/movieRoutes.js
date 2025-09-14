const express = require('express');
const { getMovies, getMovieById, addMovie } = require('../controllers/movieController');
const authMiddleware = require('../middlewares/authMiddleware');
const router = express.Router();

router.get('/', getMovies);

router.post('/', authMiddleware('admin'), addMovie);

module.exports = router;
