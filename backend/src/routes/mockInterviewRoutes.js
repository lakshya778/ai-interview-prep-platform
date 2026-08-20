const express = require('express');
const protect = require('../middleware/authMiddleware');
const { submitAnswer, getHistory } = require('../controllers/mockInterviewController');

const router = express.Router();

router.use(protect);
router.post('/submit', submitAnswer);
router.get('/history', getHistory);

module.exports = router;