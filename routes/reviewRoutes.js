const express = require('express');
const {
    addReview,
    getMovieReviews,
    getUserReviews,
    getReviewById,
    
    deleteReview,
    getAllReviews
} = require('../controllers/reviewController');
const authMiddleware = require('../middlewares/authMiddleware');
const router = express.Router();


router.get('/movie/:movieId', getMovieReviews);           
router.get('/user/:userId', getUserReviews);              
router.get('/:reviewId', getReviewById);               


router.post('/', authMiddleware(), addReview);            

router.delete('/:reviewId', authMiddleware(), deleteReview); 


router.get('/', authMiddleware('admin'), getAllReviews);  

module.exports = router;
