const axios = require('axios');
const dotenv = require('dotenv');
dotenv.config();


const OPENAI_KEY = process.env.OPENAI_API_KEY;
const USE_OPENAI = (process.env.USE_OPENAI || 'false').toLowerCase() === 'true';


async function callOpenAI(prompt) {
    if (!USE_OPENAI) {
        // fallback: simple canned response for local testing
        return `Fallback reply: I heard: "${prompt}". (Set USE_OPENAI=true and provide OPENAI_API_KEY to enable richer responses)`;
    }


    const resp = await axios.post(
        'https://api.openai.com/v1/chat/completions',
        {
            model: 'gpt-4o-mini',
            messages: [
                { role: 'system', content: 'You are a helpful customer-service assistant.' },
                { role: 'user', content: prompt }
            ],
            max_tokens: 200
        },
        {
            headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${OPENAI_KEY}`
            }
        }
    );


    return resp.data.choices[0].message.content.trim();
}


module.exports = { callOpenAI };