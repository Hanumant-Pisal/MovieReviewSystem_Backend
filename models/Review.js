const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    movieId: { type: String, required: true }, 
    movieTitle: { type: String, required: true },
    movieYear: String,
    moviePoster: String,
    rating: { type: Number, required: true, min: 1, max: 5 },
    reviewText: String,
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Review', reviewSchema);
