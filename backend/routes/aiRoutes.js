const express = require("express");
const router = express.Router();
const { generateQuestions, evaluateAnswers } = require("../controllers/aiController");
const { protect } = require("../middlewares/authMiddleware");

router.post("/generate-questions", protect, generateQuestions);
router.post("/evaluate", protect, evaluateAnswers);

module.exports = router;
