const mongoose = require('mongoose');

const dsaProblemSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    topic: { type: String, required: true },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
    userStatus: { type: String, enum: ['Solved', 'Unsolved', 'Revisit'], default: 'Unsolved' },
    problemUrl: { type: String },
    notes: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('DsaProblem', dsaProblemSchema);