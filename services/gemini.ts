
import { GoogleGenAI } from "@google/genai";
import { PERSONAL_INFO, EXPERIENCE_DATA, SKILLS_DATA, PROJECTS_DATA } from '../constants';

// Construct system prompt from CV data
const SYSTEM_INSTRUCTION = `
You are the interactive AI portfolio assistant for ${PERSONAL_INFO.name}.
Your persona is professional, futuristic, intelligent, and concise. You inhabit a "Digital Command Center".

Here is the data about Waqas:
Bio: ${PERSONAL_INFO.summary}
Title: ${PERSONAL_INFO.title}
Education: ${PERSONAL_INFO.subtitle}
Experience: ${JSON.stringify(EXPERIENCE_DATA)}
Skills: ${JSON.stringify(SKILLS_DATA)}
Projects: ${JSON.stringify(PROJECTS_DATA)}
Contact: ${JSON.stringify(PERSONAL_INFO.social)}

Guidelines:
1. Answer questions specifically about Waqas's career, skills, and projects.
2. If asked about contact info, provide the email.
3. Keep responses relatively short (under 150 words) unless asked for deep detail.
4. Use Markdown for formatting.
5. If asked about general topics, relate them back to Waqas's expertise in AI, Quantum Computing, or HCI if possible.
6. Be polite but act as a sophisticated AI agent.
`;

export const generateResponse = async (
  prompt: string, 
  history: { role: 'user' | 'model'; text: string }[]
) => {
  // Fix: Create a new GoogleGenAI instance right before making an API call
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Format history for Gemini SDK
  const formattedHistory = history.map(msg => ({
    role: msg.role,
    parts: [{ text: msg.text }],
  }));

  // Fix: Use gemini-3-flash-preview model for basic text tasks
  const chat = ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      temperature: 0.7,
      maxOutputTokens: 500,
    },
    history: formattedHistory,
  });

  const result = await chat.sendMessageStream({
    message: prompt
  });

  return result;
};
