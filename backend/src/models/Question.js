const mongoose = require('mongoose');

const questionSchema = new mongoose.Schema(
  {
    category: { type: String, enum: ['CS Fundamentals', 'HR'], required: true },
    subTopic: { type: String, required: true },
    questionText: { type: String, required: true },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
    modelAnswer: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Question', questionSchema);