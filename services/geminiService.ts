
import { GoogleGenAI, Type } from "@google/genai";
import { Lead, CRMTask, Deal } from "../types";

// Fix: Initialize GoogleGenAI with process.env.API_KEY directly as per library guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateEmail = async (params: { 
  type: 'follow-up' | 'cold' | 'reminder', 
  recipientName: string, 
  company: string, 
  extraContext?: string 
}) => {
  const prompt = `Write a professional ${params.type} email to ${params.recipientName} from ${params.company}. 
  ${params.extraContext ? `Context: ${params.extraContext}` : ''}
  Keep it concise, friendly, and goal-oriented.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
  });

  return response.text;
};

export const scoreLead = async (lead: Lead) => {
  const prompt = `Analyze this CRM lead and provide a score from 0 to 100 on their conversion probability.
  Lead Name: ${lead.name}
  Company: ${lead.company}
  Source: ${lead.source}
  Notes: ${lead.notes}
  
  Return ONLY a JSON object with 'score' (number) and 'reasoning' (string).`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          score: { type: Type.NUMBER },
          reasoning: { type: Type.STRING },
        },
        required: ["score", "reasoning"],
      },
    },
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    return { score: 50, reasoning: "Unable to calculate." };
  }
};

export const chatWithCRM = async (query: string, context: { leads: Lead[], tasks: CRMTask[], deals: Deal[] }) => {
  const prompt = `You are SmartCRM AI assistant. Use the following context to answer the user query:
  Leads: ${JSON.stringify(context.leads)}
  Tasks: ${JSON.stringify(context.tasks)}
  Deals: ${JSON.stringify(context.deals)}
  
  User: "${query}"`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      systemInstruction: "You are a helpful CRM assistant. Be concise. Help the user find insights, draft messages, or summarize data."
    }
  });

  return response.text;
};

export const getNextBestAction = async (lead: Lead) => {
  const prompt = `Suggest the single best next action for this lead:
  Lead: ${JSON.stringify(lead)}
  
  Return a short action phrase.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
  });

  return response.text;
};
