const Watchlist = require('../models/Watchlist');

exports.getUserWatchlist = async (req, res) => {
    try {
        const entries = await Watchlist.find({ userId: req.params.id });
        res.json(entries);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.addToWatchlist = async (req, res) => {
    try {
        const { imdbId, movieTitle, moviePoster, movieYear } = req.body;

        const existingEntry = await Watchlist.findOne({ userId: req.params.id, imdbId });
        if (existingEntry) return res.status(400).json({ message: 'Movie already in watchlist' });

        const newEntry = new Watchlist({ 
            userId: req.params.id, 
            imdbId,
            movieTitle,
            moviePoster,
            movieYear
        });
        await newEntry.save();

        res.json({ message: 'Movie added to watchlist' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.removeFromWatchlist = async (req, res) => {
    try {
        await Watchlist.findOneAndDelete({
            userId: req.params.id,
            imdbId: req.params.movieId
        });

        res.json({ message: 'Movie removed from watchlist' });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
