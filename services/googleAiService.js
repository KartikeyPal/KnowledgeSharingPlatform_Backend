import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();
const apiKey = process.env.GOOGLE_API_KEY;
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export const improveContent = async (content, currentTitle) => {
  try {
    const prompt = `
        You are an AI writing assistant.

        Improve the article below and suggest a stronger, clearer title.

        STRICT RULES:
        - Return output in EXACT format.
        - Do not add explanations.
        - Do not add commentary.
        - Do not add markdown.

        FORMAT:

        TITLE: <new improved title>
        CONTENT:
        <improved article content>

        Current Title:
        ${currentTitle}

        Article:
        ${content}`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text().trim();

  } catch (error) {
    console.error("AI Improve Failed:", error.message);

    return `TITLE: ${currentTitle}\nCONTENT:\n${content}`;
  }
};

export const generateSummary = async (content) => {
  try {
    const result = await model.generateContent(`
      Generate a short summary (2-3 sentences):
      ${content}
    `);

    const response = await result.response;
    return response.text();

  } catch (error) {
    console.error("AI Summary Failed:", error.message);

    // Smart fallback
    return content.substring(0, 150) + "...";
  }
};

export const suggestTags = async (content) => {
  try {
    const prompt = `
		You are an AI assistant.

		Based on the article below, generate 5 to 8 relevant technical tags.

		STRICT RULES:
		- Return tags comma-separated.
		- No explanation.
		- No numbering.
		- No extra text.
		- Only the tags.

		Article:
		${content}`;
  
    const result = await model.generateContent(prompt);
    const response = await result.response;

    return response.text().trim();

  } catch (error) {
    console.error("Tag suggestion failed:", error.message);
    return "";
  }
};