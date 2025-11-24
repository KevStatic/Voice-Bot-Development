const express = require('express');
const router = express.Router();
const { callOpenAI } = require('../services/openai');
const Conversation = require('../models/Conversation');


// POST /api/message
// body: { text: string }
router.post('/message', async (req, res) => {
    try {
        const { text } = req.body;
        if (!text) return res.status(400).json({ error: 'text required' });


        // For a real NLU you would call an intent classifier here (Rasa/Dialogflow) or
        // call OpenAI to both extract intent & generate a reply. We'll use OpenAI for reply.
        const prompt = `User: "${text}"\nRespond concisely as a helpful customer service bot.`;
        const botReply = await callOpenAI(prompt);


        // Optional: store conversation to DB
        try {
            const conv = new Conversation({ userText: text, botText: botReply });
            await conv.save();
        } catch (err) {
            console.warn('DB save failed:', err.message);
        }


        res.json({ reply: botReply });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'server error' });
    }
});


module.exports = router;