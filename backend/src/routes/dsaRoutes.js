const express = require('express');
const protect = require('../middleware/authMiddleware');
const { createProblem, getProblems, updateProblem, deleteProblem } = require('../controllers/dsaController');

const router = express.Router();

router.use(protect);
router.post('/', createProblem);
router.get('/', getProblems);
router.put('/:id', updateProblem);
router.delete('/:id', deleteProblem);

module.exports = router;