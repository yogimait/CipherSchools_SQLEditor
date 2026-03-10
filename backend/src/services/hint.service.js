const axios = require("axios");

async function generateHint(question, query) {

  const prompt = `
You are a SQL tutor.

Give a helpful hint for solving the SQL problem.

DO NOT provide the final solution.

Rules:
- Do NOT give the full solution
- Max 2 sentences
- Focus on guiding the student

Question:
${question}

User Query:
${query}
`;

  const response = await axios.post(
    "https://api.groq.com/openai/v1/chat/completions",
    {
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "user", content: prompt }
      ]
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json"
      }
    }
  );

  return response.data.choices[0].message.content;

}

module.exports = { generateHint };