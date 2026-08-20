const { GoogleGenerativeAI } = require('@google/generative-ai');

const evaluateAnswer = async (question, userAnswer) => {
  if (!process.env.GEMINI_API_KEY) {
    return fallbackEvaluate(question, userAnswer);
  }

  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-3.6-flash' });
    const prompt = `You are an interview coach. Question: "${question}". Candidate's answer: "${userAnswer}".
Respond ONLY in JSON: { "score": (0-10), "strengths": [...], "weaknesses": [...], "modelAnswer": "..." }`;

    const result = await model.generateContent(prompt);
    const text = result.response.text().replace(/```json|```/g, '').trim();
    return JSON.parse(text);
  } catch (err) {
    console.error('Gemini failed, using fallback:', err.message);
    return fallbackEvaluate(question, userAnswer);
  }
};

const fallbackEvaluate = (question, userAnswer) => {
  const wordCount = userAnswer.trim().split(/\s+/).length;
  const score = wordCount > 30 ? 6 : wordCount > 10 ? 4 : 2;
  return {
    score,
    strengths: wordCount > 10 ? ['Attempted a detailed answer'] : ['Attempted the question'],
    weaknesses: ['AI evaluation unavailable — basic scoring used'],
    modelAnswer: 'Not available in fallback mode.',
  };
};

module.exports = { evaluateAnswer };