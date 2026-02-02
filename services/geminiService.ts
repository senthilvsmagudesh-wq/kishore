
import { GoogleGenAI, Type } from "@google/genai";
import { ClassificationResult, WasteCategory } from "../types";

/**
 * Classifies waste using Gemini AI by analyzing the provided base64 image.
 * Complies with Google GenAI SDK guidelines for API key handling and model interaction.
 */
export const classifyWaste = async (base64Image: string): Promise<ClassificationResult> => {
  // Use the API key directly from process.env and create a new instance for the request
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = "Identify the waste in this image. Classify it strictly into one of these categories: Organic, Recyclable, Non-Recyclable, Hazardous. Provide the material name, a confidence score (0-1), and brief disposal advice.";

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: {
      parts: [
        { inlineData: { data: base64Image.split(',')[1], mimeType: "image/jpeg" } },
        { text: prompt }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING, description: "The waste category (Organic, Recyclable, Non-Recyclable, or Hazardous)" },
          material: { type: Type.STRING, description: "Specific material identified (e.g., Plastic Bottle, Banana Peel)" },
          confidence: { type: Type.NUMBER, description: "Model confidence score between 0 and 1" },
          advice: { type: Type.STRING, description: "Disposal advice for the user" }
        },
        required: ["category", "material", "confidence", "advice"]
      }
    }
  });

  try {
    // Extract text output from response.text property (not a method)
    const text = response.text;
    const result = JSON.parse(text || '{}');
    return {
      category: result.category as WasteCategory,
      material: result.material,
      confidence: result.confidence,
      advice: result.advice
    };
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Failed to classify image.");
  }
};