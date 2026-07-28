import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function askGemini(question) {
  const response = await ai.models.generateContent({
    model: 'gemini-3.5-flash-lite',
    contents: question,
  });

  return response.text;
}

async function main() {
  const question = process.argv[2] || 'Explain in 3 sentences what a REST API is.';

  console.log('Question sent:', question);
  console.log('---');

  try {
    const answer = await askGemini(question);
    console.log('Gemini answer:');
    console.log(answer);
  } catch (error) {
    console.error('Error calling the Gemini API:', error.message);
  }
}

main();