const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

// Protect all routes in this file
router.use(authMiddleware);

// @route   GET api/favorites
// @desc    Get user's favorite cities
// @access  Private
router.get('/', userController.getFavorites);

// @route   POST api/favorites
// @desc    Add a city to favorites
// @access  Private
router.post('/', userController.addFavorite);

// @route   DELETE api/favorites/:id
// @desc    Remove a city from favorites
// @access  Private
router.delete('/:id', userController.deleteFavorite);

module.exports = router;
