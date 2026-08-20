const express = require('express');
const protect = require('../middleware/authMiddleware');
const { createQuestion, getQuestions } = require('../controllers/questionController');

const router = express.Router();

router.post('/', protect, createQuestion);
router.get('/', protect, getQuestions);

module.exports = router;