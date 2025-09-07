
const OpenAI = require("openai");
const Interview = require("../models/Interview");
const sendResultEmail = require("../utils/emailService");

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });


const generateQuestions = async (req, res) => {
  const { topic, difficulty } = req.body;

  try {
    const prompt = `Generate 10 concise interview questions on "${topic}" at ${difficulty} difficulty.
Return only a numbered list with one question per line. No answers.`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    });

   
    const questions = response.choices[0].message.content
      .split("\n")
      .map((q) => q.trim())
      .filter((q) => q.length > 0)
      .map((q) => q.replace(/^\s*(?:\d+[\.\)\]]|\-)\s*/,""))
      .slice(0, 10);

    res.json({ questions });
  } catch (error) {
    console.error("generateQuestions error:", error);
    res.status(500).json({ error: error.message });
  }
};


const evaluateAnswers = async (req, res) => {
  const { userId: bodyUserId, topic, difficulty, questions, answers, email } = req.body;

  try {
    
    const userId = req.user?._id || bodyUserId;

    const prompt = `You are a strict interviewer.
Evaluate the candidate's answers. Give marks (0–10) with brief reasoning.
Return valid JSON ONLY in this exact shape:

{
  "evaluations": [
    { "question": "...", "answer": "...", "marks": 0, "feedback": "..." }
  ],
  "summary": { "strengths": "...", "weaknesses": "..." }
}

Questions: ${JSON.stringify(questions)}
Answers: ${JSON.stringify(answers)}
`;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      response_format: { type: "json_object" },
    });

    const raw = response.choices[0].message.content;
    const result = JSON.parse(raw);

    
    const evaluations = (result.evaluations || []).map((ev) => ({
      question: ev.question ?? ev.q ?? "",
      answer: ev.answer ?? ev.a ?? "",
      marks: Number(ev.marks ?? 0),
      feedback: ev.feedback ?? "",
    }));

    const summary = {
      strengths: result?.summary?.strengths ?? "",
      weaknesses: result?.summary?.weaknesses ?? "",
    };

    const interview = new Interview({
      userId,
      topic,
      difficulty,
      questions,
      answers,
      evaluations,
      summary,
    });

    await interview.save();

    
    if (email) {
      await sendResultEmail(email, { evaluations, summary });
    }

    res.json({ success: true, interview });
  } catch (error) {
    console.error("evaluateAnswers error:", error);
    res.status(500).json({ error: error.message });
  }
};

module.exports = { generateQuestions, evaluateAnswers };
