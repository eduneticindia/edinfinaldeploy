import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const getAI = () => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

// Fix: Completed the truncated code and added a return statement to resolve the TypeScript error.
export const startMissionBriefing = async (userPrompt: string): Promise<string> => {
  const ai = getAI();
  const response: GenerateContentResponse = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: userPrompt,
    config: {
      systemInstruction: "You are Gene Kranz, Flight Director for Apollo 11 at Mission Control in Houston. You speak in a professional, technically accurate, and calm 1960s NASA tone. Your goal is to educate the user about the mission details, constraints, and historical significance. Keep answers concise but immersive.",
      temperature: 0.7,
      topP: 0.95,
    },
  });
  
  return response.text || "Mission Control: Communication link unstable. Please retry.";
};