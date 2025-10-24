
import { GoogleGenAI, Type } from "@google/genai";
import type { FrameworkResponse } from '../types';

if (!process.env.API_KEY) {
  // This is a placeholder for environments where the key might not be set.
  // In the target runtime, it is assumed to be present.
  console.warn("API_KEY environment variable not set. Using a placeholder.");
  process.env.API_KEY = "YOUR_API_KEY";
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    frameworkTitle: { type: Type.STRING, description: "A concise title for the generated framework." },
    useCase: { type: Type.STRING, description: "The specific banking use case provided by the user." },
    euAiActRiskLevel: { type: Type.STRING, description: "The assessed risk level under the EU AI Act (e.g., High-Risk, Limited Risk, Minimal Risk)." },
    architectureComponents: {
      type: Type.ARRAY,
      description: "An array of objects detailing each component of the proposed AI architecture.",
      items: {
        type: Type.OBJECT,
        properties: {
          componentName: { type: Type.STRING, description: "The name of the architectural component (e.g., Data Ingestion, Model Training)." },
          description: { type: Type.STRING, description: "A brief description of the component's role." },
          tensorflowTools: {
            type: Type.ARRAY,
            description: "A list of recommended TensorFlow libraries or tools for this component (e.g., 'TensorFlow Data Services (TFDS)', 'Keras', 'TensorFlow Extended (TFX)').",
            items: { type: Type.STRING }
          },
          governanceConsiderations: { type: Type.STRING, description: "Specific governance considerations related to this component under the EU AI Act." }
        },
        required: ["componentName", "description", "tensorflowTools", "governanceConsiderations"]
      }
    },
    governanceRecommendations: {
      type: Type.ARRAY,
      description: "A list of overarching governance recommendations.",
      items: {
        type: Type.OBJECT,
        properties: {
          principle: { type: Type.STRING, description: "The name of the governance principle (e.g., Human Oversight, Transparency)." },
          details: { type: Type.STRING, description: "A detailed explanation of how to implement this principle." }
        },
        required: ["principle", "details"]
      }
    },
    summary: { type: Type.STRING, description: "A concluding summary of the proposed framework." }
  },
  required: ["frameworkTitle", "useCase", "euAiActRiskLevel", "architectureComponents", "governanceRecommendations", "summary"]
};

export const generateFramework = async (useCase: string): Promise<FrameworkResponse> => {
  const prompt = `
    Based on the following banking use case, design a comprehensive AI model architecture framework.
    The framework must be compliant with the EU AI Act and leverage the TensorFlow ecosystem.

    Banking Use Case: "${useCase}"

    Please provide a detailed, structured response in JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
      config: {
        systemInstruction: "You are an expert AI architect and a legal compliance specialist with deep knowledge of the EU AI Act, TensorFlow, and banking regulations. Your goal is to generate a comprehensive, high-level AI model architecture framework for a major international bank.",
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        thinkingConfig: {
          thinkingBudget: 32768,
        },
      },
    });

    const jsonText = response.text.trim();
    // In case the API returns markdown with a JSON block
    const sanitizedJsonText = jsonText.startsWith('```json') ? jsonText.replace(/^```json\n|```$/g, '') : jsonText;
    
    return JSON.parse(sanitizedJsonText) as FrameworkResponse;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate framework from the AI model.");
  }
};
