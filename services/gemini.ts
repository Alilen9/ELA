
import { GoogleGenAI, Type } from "@google/genai";
import { PRODUCTS } from "../constants";

// Initialize GoogleGenAI with mandatory named parameter apiKey
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getStylistRecommendation = async (userDescription: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a professional luxury fashion stylist for ELA. 
      Analyze the user's description of their occasion or outfit: "${userDescription}".
      
      Recommend 2-3 items from our collection that would look best.
      Available Products: ${PRODUCTS.map(p => `ID: ${p.id}, Name: ${p.name}, Description: ${p.description}`).join("; ")}
      
      Provide your response in JSON format.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reasoning: {
              type: Type.STRING,
              description: "A professional styling tip explaining why these pieces work together."
            },
            recommendedProductIds: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "The IDs of the recommended products."
            }
          },
          required: ["reasoning", "recommendedProductIds"]
        }
      }
    });

    // Access .text property directly as per the latest SDK guidelines
    const result = JSON.parse(response.text);
    return result;
  } catch (error) {
    console.error("Stylist API Error:", error);
    return {
      reasoning: "I'm having a little trouble connecting to my fashion sense right now! But I always recommend our best-selling Gilded Hoops for any occasion.",
      recommendedProductIds: ["2"]
    };
  }
};
