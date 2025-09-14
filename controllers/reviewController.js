const Review = require('../models/Review');

exports.addReview = async (req, res) => {
    try {
        const { movieId, movieTitle, movieYear, moviePoster, rating, reviewText } = req.body;
        const userId = req.user.id;

        
        const existingReview = await Review.findOne({ userId, movieId });
        if (existingReview) {
            return res.status(400).json({ message: 'You have already reviewed this movie' });
        }

        const review = new Review({
            userId,
            movieId, // IMDB ID
            movieTitle,
            movieYear,
            moviePoster,
            rating,
            reviewText
        });

        await review.save();
        
        
        await review.populate('userId', 'username email');

        res.status(201).json(review);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};


exports.getMovieReviews = async (req, res) => {
    try {
        const { movieId } = req.params;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const reviews = await Review.find({ movieId })
            .populate('userId', 'username')
            .sort({ timestamp: -1 })
            .skip(skip)
            .limit(limit);

        const totalReviews = await Review.countDocuments({ movieId });
        const averageRating = await Review.aggregate([
            { $match: { movieId: movieId } },
            { $group: { _id: null, avgRating: { $avg: '$rating' } } }
        ]);

        res.json({
            reviews,
            totalReviews,
            averageRating: averageRating[0]?.avgRating || 0,
            currentPage: page,
            totalPages: Math.ceil(totalReviews / limit)
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};


exports.getUserReviews = async (req, res) => {
    try {
        const { userId } = req.params;
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const skip = (page - 1) * limit;

        const reviews = await Review.find({ userId })
            .sort({ timestamp: -1 })
            .skip(skip)
            .limit(limit);

        const totalReviews = await Review.countDocuments({ userId });

        res.json({
            reviews,
            totalReviews,
            currentPage: page,
            totalPages: Math.ceil(totalReviews / limit)
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};


exports.getReviewById = async (req, res) => {
    try {
        const { reviewId } = req.params;
        
        const review = await Review.findById(reviewId)
            .populate('userId', 'username');

        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        res.json(review);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};


exports.deleteReview = async (req, res) => {
    try {
        const { reviewId } = req.params;
        const userId = req.user.id;

        const review = await Review.findById(reviewId);
        if (!review) {
            return res.status(404).json({ message: 'Review not found' });
        }

        
        if (review.userId.toString() !== userId && req.user.role !== 'admin') {
            return res.status(403).json({ message: 'Not authorized to delete this review' });
        }

        await Review.findByIdAndDelete(reviewId);
        res.json({ message: 'Review deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};


exports.getAllReviews = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 20;
        const skip = (page - 1) * limit;

        const reviews = await Review.find()
            .populate('userId', 'username email')
            .sort({ timestamp: -1 })
            .skip(skip)
            .limit(limit);

        const totalReviews = await Review.countDocuments();

        res.json({
            reviews,
            totalReviews,
            currentPage: page,
            totalPages: Math.ceil(totalReviews / limit)
        });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};
