import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    condition: { type: Type.STRING },
    recommendedSpecialist: { type: Type.STRING },
    recommendedMedicine: {
      type: Type.OBJECT,
      properties: {
        name: { type: Type.STRING },
        dosage: { type: Type.STRING },
        sideEffects: { type: Type.STRING },
        precautions: { type: Type.STRING },
        manufacturer: { type: Type.STRING },
      }
    },
    alternativeMedicines: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING },
          dosage: { type: Type.STRING },
          sideEffects: { type: Type.STRING },
          precautions: { type: Type.STRING },
          manufacturer: { type: Type.STRING },
        }
      }
    },
    cautions: { type: Type.STRING },
    medicalDisclaimer: { type: Type.STRING },
  }
};

export const analyzeSymptoms = async (symptoms: string): Promise<AnalysisResult> => {
  try {
    const prompt = `
      You are an expert Clinical Pharmacist and Medical Diagnostic AI. 
      Analyze symptoms: "${symptoms}".

      STRICT MEDICAL GUIDELINES:
      1. **Condition**: Predict the most likely condition. If emergency, output "Immediate Medical Attention Required".
      2. **Specialist**: Recommend the exact TYPE of specialist doctor required (e.g., "Cardiologist", "Dermatologist", "General Physician", "Neurologist", "ENT Specialist"). Do NOT provide a doctor's name, just the specialty type.
      3. **Adult Dosages ONLY**: Standard adult OTC dosages.
      4. **Accuracy**: Real medicine names, manufacturers, and safety info.
      
      OUTPUT REQUIREMENTS:
      - **recommendedSpecialist**: The type of doctor (string).
      - **Recommended Medicine**: OTC or first-line treatment.
      - **Disclaimer**: Mandatory.

      Language: Support English/Tamil inputs. Output JSON in English.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const data = JSON.parse(text) as AnalysisResult;
    return data;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};

export const translateToTamil = async (data: AnalysisResult): Promise<AnalysisResult> => {
  try {
    const prompt = `
      Act as a professional medical translator. Translate the values of the provided JSON object into Tamil.
      
      Rules:
      1. Maintain medical accuracy.
      2. Keep JSON structure exactly the same.
      3. Transliterate English proper nouns (Medicines, Manufacturers).
      4. Translate the 'recommendedSpecialist' field accurately (e.g. Cardiologist -> இருதய நிபுணர்).
      
      Source JSON:
      ${JSON.stringify(data)}
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI for translation");

    return JSON.parse(text) as AnalysisResult;
  } catch (error) {
    console.error("Gemini Translation Error:", error);
    throw error;
  }
};