const express = require('express');
const {
    getAdminStats,
    getAllUsers,
    deleteUser,
    deleteMovie,
    getAllReviewsAdmin,
    
} = require('../controllers/adminController');
const authMiddleware = require('../middlewares/authMiddleware');
const router = express.Router();


router.use(authMiddleware('admin'));


router.get('/stats', getAdminStats);


router.get('/users', getAllUsers);
router.delete('/users/:userId', deleteUser);



router.delete('/movies/:movieId', deleteMovie);


router.get('/reviews', getAllReviewsAdmin);


module.exports = router;
