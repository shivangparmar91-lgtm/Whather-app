const express = require('express');
const router = express.Router();
const weatherController = require('../controllers/weatherController');

// @route   GET api/weather/:city
// @desc    Get weather data for a city
// @access  Public
router.get('/:city', weatherController.getWeather);

module.exports = router;
