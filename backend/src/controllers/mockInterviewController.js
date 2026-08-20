const MockInterview = require('../models/MockInterview');
const Question = require('../models/Question');
const { evaluateAnswer } = require('../services/llmService');

const submitAnswer = async (req, res) => {
  try {
    const { questionId, userAnswer } = req.body;

    const question = await Question.findById(questionId);
    if (!question) return res.status(404).json({ message: 'Question not found' });

    const evaluation = await evaluateAnswer(question.questionText, userAnswer);

    const record = await MockInterview.create({
      user: req.user._id,
      question: questionId,
      userAnswer,
      ...evaluation,
    });

    res.status(201).json(record);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getHistory = async (req, res) => {
  const history = await MockInterview.find({ user: req.user._id }).populate('question');
  res.json(history);
};

module.exports = { submitAnswer, getHistory };