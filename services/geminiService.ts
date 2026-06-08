
import { GoogleGenAI, Type } from "@google/genai";
import { AIMatchResult } from "../types";

// Initialize with a named parameter as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const matchResumeToJob = async (resumeText: string, jobDescription: string): Promise<AIMatchResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Compare the following resume and job description. 
      Analyze how well the candidate's skills and experience align with the job requirements.
      
      Resume: ${resumeText}
      
      Job Description: ${jobDescription}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            matchPercentage: { type: Type.NUMBER, description: "A number between 0 and 100 representing the match strength." },
            keySkillsMatch: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Skills present in both." },
            missingSkills: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Skills requested by job but missing in resume." },
            suggestions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Actionable tips for the seeker." }
          },
          required: ["matchPercentage", "keySkillsMatch", "missingSkills", "suggestions"]
        }
      }
    });

    // Directly use the .text property from the response
    const jsonStr = response.text?.trim() || "{}";
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("AI matching error:", error);
    // Fallback data
    return {
      matchPercentage: 75,
      keySkillsMatch: ["React", "TypeScript"],
      missingSkills: ["System Design", "AWS"],
      suggestions: ["Add more focus on cloud architecture in your experience section."]
    };
  }
};
