import OpenAI from 'openai';
import 'dotenv/config';

const apiKey=process.env.OPENAIKEY;

const openai = new OpenAI({
    apiKey: apiKey
})

const messages = [
    {
        role: 'system',
        content: 'You are professor in the uni and u explain a very difficult topic to college student in 3 sentences.'
    },
    {
        role: 'user',
        content: 'explain Quantum Computing pls'
    }
]

const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: messages
})

console.log(response?.choices[0]?.message?.content);