const mongoose = require('mongoose');

const watchlistSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    imdbId: { type: String, required: true }, 
    movieTitle: { type: String, required: true },
    moviePoster: { type: String },
    movieYear: { type: String },
    dateAdded: { type: Date, default: Date.now }
});


watchlistSchema.index({ userId: 1, imdbId: 1 }, { unique: true });

module.exports = mongoose.model('Watchlist', watchlistSchema);
