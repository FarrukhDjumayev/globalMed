
import { GoogleGenAI, Type } from "@google/genai";

export async function getMedicalRecommendations(userProfile: string, availableData: any[]) {
  if (!process.env.API_KEY) return [];

  // Create instance right before use to ensure latest key
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    Based on this user profile: "${userProfile}", 
    rank and recommend exactly top 3 items from the following verified medical opportunities list.
    
    Data Pool: ${JSON.stringify(availableData)}
    
    CRITICAL RULES: 
    1. Only recommend from the provided Pool. Do NOT invent new programs.
    2. Provide a compelling reason for each choice.
    3. Return valid JSON only in the schema provided.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING, description: 'The unique ID of the recommended item from the data pool.' },
              reason: { type: Type.STRING, description: 'Short reason why this matches the user profile.' }
            },
            required: ["id", "reason"]
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini Recommendation Error:", error);
    return [];
  }
}
