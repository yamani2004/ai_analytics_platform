import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const run = async () => {
  try {
    const models = await ai.models.list();
    console.log("Available Models:\n", models);
  } catch (error) {
    console.error("Error fetching models:", error);
  }
};

run();