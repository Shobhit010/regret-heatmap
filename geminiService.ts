
import { GoogleGenAI, Type } from "@google/genai";
import { RegretNode, HeatmapProfile } from "./types";

export async function getFutureRegretAnalysis(profile: HeatmapProfile) {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-3-flash-preview';

  const prompt = `
    You are a world-class behavioral psychologist and life strategist. 
    Analyze the following "Regret Heatmap" data for a ${profile.age}-year-old individual named ${profile.name}.
    Current Regrets: ${JSON.stringify(profile.regrets)}
    
    Tasks:
    1. Identify the "Silent Creep": Which domain is currently underrepresented but will likely explode in regret intensity in the next 10-20 years?
    2. Define the "Unlived Life": Based on their patterns, what is the specific path they are neglecting?
    3. Actionable Pivot: Provide 3 high-impact behavioral changes to minimize "Deathbed Regret."
    
    Output in a structured, philosophical, yet actionable format. Use high-quality prose.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 0.9,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "The oracle is silent. Please ensure your intentions are clear and try again.";
  }
}

export async function getWisdomSummary() {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = 'gemini-3-flash-preview';

  const prompt = `
    Write a short, powerful, 3-paragraph essay titled "What People Realize Too Late."
    It must focus on the psychological distinction between action regrets (what we did) and inaction regrets (the risks we didn't take).
    Make it hit emotionally but remain grounded. Avoid clichés.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt
    });
    return response.text;
  } catch (error) {
    return "Wisdom comes with time; try again in a moment.";
  }
}
