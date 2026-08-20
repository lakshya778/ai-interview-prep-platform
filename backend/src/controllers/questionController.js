const Question = require('../models/Question');

const createQuestion = async (req, res) => {
  const question = await Question.create(req.body);
  res.status(201).json(question);
};

const getQuestions = async (req, res) => {
  const filter = {};
  if (req.query.category) filter.category = req.query.category;
  const questions = await Question.find(filter);
  res.json(questions);
};

module.exports = { createQuestion, getQuestions };