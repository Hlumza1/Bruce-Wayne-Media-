
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: (process.env as any).API_KEY || '' });

export const generateMarketingStrategy = async (businessName: string, niche: string, goals: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are the chief strategist at Bruce Wayne Media, South Africa's leading high-end agency specializing in Google Ads and Web Development. 
      Generate a professional, efficient, and data-driven marketing roadmap for a business named "${businessName}" in the "${niche}" niche. 
      The strategy MUST be optimized for the South African market (ZAR currency, local consumer behavior, high mobile usage, and SA-specific digital trends).
      Goals: "${goals}". Output only valid JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            niche: { type: Type.STRING },
            pillars: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            growthProjection: { type: Type.STRING },
            actionSteps: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["niche", "pillars", "growthProjection", "actionSteps"]
        }
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text received from AI");
    }

    const jsonStr = text.trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Error generating strategy:", error);
    throw error;
  }
};
