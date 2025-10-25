const axios = require('axios');
require('dotenv').config();
const pool = require('../config/db'); // optional: to log chats

// ================= Chatbot =================
const chatWithBot = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) return res.status(400).json({ message: 'Prompt is required' });

    // OpenAI API request
    const response = await axios.post(
      'https://api.openai.com/v1/completions',
      {
        model: "text-davinci-003",
        prompt: prompt,
        max_tokens: 150,
        temperature: 0.7
      },
      {
        headers: {
  'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
  'Content-Type': 'application/json'
}
      }
    );

    const botReply = response.data.choices[0].text.trim();

    // Optional: Save chat in DB for analytics
    await pool.query(
      'INSERT INTO chat_logs (user_prompt, ai_response) VALUES ($1,$2)',
      [prompt, botReply]
    );

    res.json({ reply: botReply });

  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ message: 'Error contacting chatbot' });
  }
};

module.exports = { chatWithBot };
