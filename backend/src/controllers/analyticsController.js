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

    const interviews = await MockInterview.find({ user: userId }).populate('question');
    const avgScore = interviews.length
      ? (interviews.reduce((sum, i) => sum + (i.score || 0), 0) / interviews.length).toFixed(1)
      : 0;

    const interviewTopicMap = {};
    interviews.forEach((i) => {
      const topic = i.question?.subTopic || 'Other';
      if (!interviewTopicMap[topic]) interviewTopicMap[topic] = { total: 0, count: 0 };
      interviewTopicMap[topic].total += i.score || 0;
      interviewTopicMap[topic].count += 1;
    });
    const interviewTopicBreakdown = Object.entries(interviewTopicMap).map(([topic, v]) => ({
      topic,
      avgScore: (v.total / v.count).toFixed(1),
      attempts: v.count,
    }));

    // Streak calculation — combine DSA solved dates + interview attempt dates
    const solvedProblemsList = await DsaProblem.find({ user: userId, status: 'Solved' });
    const activityDates = new Set([
      ...interviews.map((i) => new Date(i.createdAt).toDateString()),
      ...solvedProblemsList.map((p) => new Date(p.updatedAt).toDateString()),
    ]);

    let streak = 0;
    let checkDate = new Date();
    while (activityDates.has(checkDate.toDateString())) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    }

    res.json({
      dsa: { total: totalProblems, solved: solvedProblems, topicBreakdown },
      mockInterview: { totalAttempts: interviews.length, avgScore, topicBreakdown: interviewTopicBreakdown },
      streak,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message });
  }
};

module.exports = { getDashboard };