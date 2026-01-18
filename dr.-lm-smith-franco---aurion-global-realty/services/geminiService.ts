
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getMarketInsights = async (topic: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `As an elite real estate expert for Dr. LM Smith-Franco, provide a concise, professional SEO-optimized market insight or advice for the topic: ${topic}. Focus on the Dallas-Fort Worth Metroplex and the benefits of Land Trusts for asset protection and privacy.`,
      config: {
        temperature: 0.7,
        topP: 0.95,
        maxOutputTokens: 500,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The DFW market continues to show strong demand for luxury properties and strategic land trust allocations. Contact Dr. LM Smith-Franco for a private consultation.";
  }
};
