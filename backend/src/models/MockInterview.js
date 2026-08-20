const mongoose = require('mongoose');

const mockInterviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    question: { type: mongoose.Schema.Types.ObjectId, ref: 'Question', required: true },
    userAnswer: { type: String, required: true },
    score: { type: Number },
    strengths: [String],
    weaknesses: [String],
    modelAnswer: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('MockInterview', mockInterviewSchema);