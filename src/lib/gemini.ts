import { GoogleGenerativeAI } from "@google/generative-ai";

/**
 * Returns a configured GoogleGenerativeAI instance.
 * Throws if GEMINI_API_KEY is not set in the environment.
 */
export const getGemini = (): GoogleGenerativeAI => {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("Missing GEMINI_API_KEY environment variable");
  }
  return new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
};
