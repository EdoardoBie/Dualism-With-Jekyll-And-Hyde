import { GoogleGenAI } from "@google/genai";
import { Philosopher } from "../types";
import { PLATO_SYSTEM_INSTRUCTION, NIETZSCHE_SYSTEM_INSTRUCTION } from "../constants";

// Helper to get API key safely
const getApiKey = (): string | undefined => {
    return process.env.API_KEY;
}

export const generatePhilosophicalResponse = async (
  userMessage: string,
  philosopher: Philosopher
): Promise<string> => {
  const apiKey = getApiKey();
  
  if (!apiKey) {
    return "Error: API_KEY is missing from the environment. Please configure it.";
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const systemInstruction = philosopher === Philosopher.PLATO 
    ? PLATO_SYSTEM_INSTRUCTION 
    : NIETZSCHE_SYSTEM_INSTRUCTION;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userMessage,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7, // Creative but grounded in persona
      }
    });

    return response.text || "I ponder in silence...";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The connection to the philosophical realm is severed (API Error).";
  }
};