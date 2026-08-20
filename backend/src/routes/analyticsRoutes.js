const express = require('express');
const protect = require('../middleware/authMiddleware');
const { getDashboard } = require('../controllers/analyticsController');

const router = express.Router();
router.get('/dashboard', protect, getDashboard);

module.exports = router;