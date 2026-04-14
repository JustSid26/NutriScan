import { Groq } from "groq-sdk";

/**
 * Returns a configured Groq SDK client instance.
 * Throws if GROQ_API_KEY is not set in the environment.
 */
export const getGroq = (): Groq => {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("Missing GROQ_API_KEY environment variable");
  }
  return new Groq({ apiKey: process.env.GROQ_API_KEY });
};
