const mongoose = require('mongoose');

const evaluationSchema = new mongoose.Schema({
  question: String,
  answer: String,
  marks: Number,
  feedback: String,
});

const interviewSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, 
  topic: String,
  difficulty: String,
  questions: [String],
  answers: [String],
  evaluations: [evaluationSchema],
  summary: {
    strengths: String,
    weaknesses: String,
  },
  createdAt: { type: Date, default: Date.now },
});


module.exports =  mongoose.model("Interview", interviewSchema);
