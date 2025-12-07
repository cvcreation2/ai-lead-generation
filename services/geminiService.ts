import { GoogleGenAI, Type } from "@google/genai";
import { FormData, GeneratedContent } from "../types";

const apiKey = process.env.API_KEY;

if (!apiKey) {
  console.error("API_KEY is missing from environment variables.");
}

const ai = new GoogleGenAI({ apiKey: apiKey || "dummy-key-for-build" });

export const generateLeadData = async (formData: FormData): Promise<GeneratedContent> => {
  const modelId = "gemini-2.5-flash";

  const prompt = `
    Generate a comprehensive lead generation report for the following context:
    
    Target Industry: ${formData.industry}
    Target Location: ${formData.location}
    Primary Goal: ${formData.outputType}

    I need a JSON response containing:
    1. A list of 20 realistic lead personas/businesses suitable for this industry in this location.
    2. An effective cold email outreach script.
    3. An effective cold call script.
    4. A high-converting offer recommendation.
    5. 3 catchy ad headlines.

    Ensure the tone is professional yet persuasive.
  `;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            leads: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  businessName: { type: Type.STRING },
                  businessType: { type: Type.STRING },
                  painPoints: { type: Type.STRING, description: "Key frustrations this business faces" },
                  needs: { type: Type.STRING, description: "What services they likely need immediately" }
                }
              }
            },
            emailScript: { type: Type.STRING },
            coldCallScript: { type: Type.STRING },
            offerRecommendation: { type: Type.STRING },
            headlines: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    if (!response.text) {
      throw new Error("No data returned from AI");
    }

    const data = JSON.parse(response.text) as GeneratedContent;
    return data;

  } catch (error) {
    console.error("Error generating leads:", error);
    throw new Error("Failed to generate lead data. Please check your API key and try again.");
  }
};