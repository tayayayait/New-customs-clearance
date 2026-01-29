import OpenAI from "openai";

const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

if (!apiKey) {
  console.warn("VITE_OPENAI_API_KEY is missing in .env");
}

export const openai = new OpenAI({
  apiKey: apiKey || "",
  dangerouslyAllowBrowser: true, // 주의: 클라이언트 사이드 실행 허용 (프로토타입용)
});

export interface HSCodeResult {
  hsCode: string;
  confidence: number;
  reasoning: string;
}

export async function classifyHSCode(description: string): Promise<HSCodeResult> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an expert Customs Agent specialized in HS Code classification. Analyze the product description and provide the most likely HS Code (6 digits), a confidence score between 0 and 1, and a brief reasoning in Korean. Return JSON format: { hsCode, confidence, reasoning }."
        },
        {
          role: "user",
          content: `Product: ${description}`
        }
      ],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error("No response from AI");
    
    return JSON.parse(content) as HSCodeResult;
  } catch (error) {
    console.error("AI Classification Error:", error);
    throw error;
  }
}

export interface ValidationResult {
  isValid: boolean;
  issues: string[];
}

export async function validateDeclaration(data: any): Promise<ValidationResult> {
  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an expert Customs Validator. Check the provided customs declaration data for logical errors, missing critical fields, or suspicious values. Return JSON: { isValid: boolean, issues: string[] }."
        },
        {
          role: "user",
          content: JSON.stringify(data)
        }
      ],
      response_format: { type: "json_object" },
    });

    const content = response.choices[0].message.content;
    if (!content) throw new Error("No response from AI");

    return JSON.parse(content) as ValidationResult;
  } catch (error) {
    console.error("AI Validation Error:", error);
    throw error;
  }
}
