const User = require('../models/User');
const Review = require('../models/Review');


exports.getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.params.id).select('-passwordHash');
        const reviews = await Review.find({ userId: req.params.id }).populate('movieId', 'title');

        res.json({ user, reviews });
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};

exports.updateUserProfile = async (req, res) => {
    try {
        const updates = req.body;
        const updatedUser = await User.findByIdAndUpdate(req.params.id, updates, { new: true }).select('-passwordHash');

        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};




