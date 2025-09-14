const express = require('express');
const { getUserWatchlist, addToWatchlist, removeFromWatchlist } = require('../controllers/watchlistController');
const authMiddleware = require('../middlewares/authMiddleware');
const router = express.Router();

router.get('/:id', authMiddleware(), getUserWatchlist);
router.post('/:id', authMiddleware(), addToWatchlist);
router.delete('/:id/:movieId', authMiddleware(), removeFromWatchlist);

module.exports = router;
