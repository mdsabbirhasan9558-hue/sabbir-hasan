
import { GoogleGenAI, Type } from "@google/genai";
import { ScannedDocument } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeReceipt = async (base64Image: string): Promise<ScannedDocument> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: base64Image,
          },
        },
        {
          text: "Extract data from this receipt into a structured JSON format. Identify vendor, date, total amount, tax amount, currency, and a list of line items."
        }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          vendor: { type: Type.STRING },
          date: { type: Type.STRING },
          total: { type: Type.NUMBER },
          tax: { type: Type.NUMBER },
          currency: { type: Type.STRING },
          items: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                description: { type: Type.STRING },
                price: { type: Type.NUMBER }
              },
              required: ["description", "price"]
            }
          }
        },
        required: ["vendor", "date", "total", "currency", "items"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const getFinancialAdvice = async (history: { role: string; content: string }[], prompt: string): Promise<string> => {
  const chat = ai.chats.create({
    model: 'gemini-3-pro-preview',
    config: {
      systemInstruction: "You are a senior professional accountant and tax advisor. Provide concise, accurate, and ethical financial advice based on the user's queries. If the query is ambiguous, ask for clarification. Always cite potential tax code sections if relevant (e.g., IRC for US, or general GAAP principles).",
      temperature: 0.7,
    },
  });

  // Reconstruct history
  // Note: chat.sendMessage handles the turn, so we just send the current prompt
  const result = await chat.sendMessage({ message: prompt });
  return result.text || "I'm sorry, I couldn't process that request.";
};
