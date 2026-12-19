
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY is missing from backend .env");
}

const ai = new GoogleGenAI({ apiKey });

export const generateAIResponse = async (
  prompt: string
): Promise<string> => {
  const maxAttempts = 3;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: prompt,
      });

      return (
        response.text ||
        "I'm unable to generate a response right now. Please try again."
      );
    } catch (error) {
      console.error(`Gemini attempt ${attempt} failed:`, error);

      if (attempt === maxAttempts) {
        throw new Error("Gemini is temporarily unavailable. Please try again later.");
      }

      const delay = 1000 * Math.pow(2, attempt - 1);

      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw new Error("Failed to generate AI response");
};
