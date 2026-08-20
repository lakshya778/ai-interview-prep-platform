const DsaProblem = require('../models/DsaProblem');
const MockInterview = require('../models/MockInterview');

const getDashboard = async (req, res) => {
  try {
    const userId = req.user._id;

    const totalProblems = await DsaProblem.countDocuments({ user: userId });
    const solvedProblems = await DsaProblem.countDocuments({ user: userId, status: 'Solved' });

    const topicBreakdown = await DsaProblem.aggregate([
      { $match: { user: userId } },
      { $group: { _id: '$topic', count: { $sum: 1 }, solved: { $sum: { $cond: [{ $eq: ['$status', 'Solved'] }, 1, 0] } } } },
    ]);

    const interviews = await MockInterview.find({ user: userId });
    const avgScore = interviews.length
      ? (interviews.reduce((sum, i) => sum + (i.score || 0), 0) / interviews.length).toFixed(1)
      : 0;

    res.json({
      dsa: { total: totalProblems, solved: solvedProblems, topicBreakdown },
      mockInterview: { totalAttempts: interviews.length, avgScore },
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { getDashboard };