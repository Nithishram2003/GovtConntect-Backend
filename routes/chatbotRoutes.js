const express = require('express');
const router = express.Router();
const { chatWithBot } = require('../controllers/chatbotController');

// Public route: user sends question
router.post('/', chatWithBot);  // POST /api/chat

module.exports = router;
