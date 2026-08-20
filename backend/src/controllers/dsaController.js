const DsaProblem = require('../models/DsaProblem');

const createProblem = async (req, res) => {
  try {
    const problem = await DsaProblem.create({ ...req.body, user: req.user._id });
    res.status(201).json(problem);
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

const getProblems = async (req, res) => {
  const problems = await DsaProblem.find({ user: req.user._id });
  res.json(problems);
};

const updateProblem = async (req, res) => {
  const problem = await DsaProblem.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    req.body,
    { new: true }
  );
  if (!problem) return res.status(404).json({ message: 'Not found' });
  res.json(problem);
};

const deleteProblem = async (req, res) => {
  const problem = await DsaProblem.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!problem) return res.status(404).json({ message: 'Not found' });
  res.json({ message: 'Deleted' });
};

module.exports = { createProblem, getProblems, updateProblem, deleteProblem };