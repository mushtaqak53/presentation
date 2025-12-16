import { GoogleGenAI, Type } from "@google/genai";
import { PresentationData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generatePresentationContent = async (topic: string): Promise<PresentationData> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Act as a professional research consultant. Create a comprehensive, detailed presentation about: "${topic}". 
      
      Structure the presentation with exactly 8 slides in this order:
      1. Introduction/Overview
      2. Historical Context or Background
      3. Key Core Concepts (Deep Dive)
      4. Market Analysis or Current Trends
      5. Major Challenges & Risks
      6. Strategic Opportunities
      7. Future Outlook / Predictions
      8. Conclusion & Key Takeaways

      For EACH slide, provide:
      - A professional "title".
      - 4-5 detailed, research-backed "bulletPoints" (full sentences preferred).
      - A "speakerNotes" paragraph (approx 50-80 words) for the presenter to say.
      - A creative "imagePrompt" for a slide visual.
      
      Also provide a catchy "mainTitle" and "subTitle" for the deck.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            topic: { type: Type.STRING },
            mainTitle: { type: Type.STRING },
            subTitle: { type: Type.STRING },
            slides: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  bulletPoints: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  imagePrompt: { type: Type.STRING },
                  speakerNotes: { type: Type.STRING }
                },
                required: ["title", "bulletPoints", "imagePrompt", "speakerNotes"]
              }
            }
          },
          required: ["topic", "mainTitle", "subTitle", "slides"]
        }
      }
    });

    if (!response.text) {
      throw new Error("No response from AI");
    }

    const data = JSON.parse(response.text) as PresentationData;
    // Default to modern-blue theme for new generations
    data.themeId = 'modern-blue';
    return data;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};