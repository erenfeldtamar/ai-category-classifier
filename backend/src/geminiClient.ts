import { GoogleGenerativeAI } from "@google/generative-ai";
import { CATEGORIES, Category } from "./categories";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY ?? "");

export interface ClassificationResult {
  category: Category;
  confidence: number;
}

export async function classifyText(text: string): Promise<ClassificationResult> {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
    generationConfig: { responseMimeType: "application/json" },
  });

  const prompt =
    `You are a strict text classifier. Classify the given text into exactly one of these categories: ${CATEGORIES.join(", ")}. ` +
    `If nothing fits well, use "Other". Respond with ONLY a JSON object, no other text, in this exact shape: ` +
    `{"category": "<one of the categories>", "confidence": <number between 0 and 1>}.\n\nText:\n${text}`;

  const result = await model.generateContent(prompt);
  const raw = result.response.text();

  let parsed: { category?: string; confidence?: number };
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error(`Model did not return valid JSON: ${raw}`);
  }

  const category = CATEGORIES.includes(parsed.category as Category)
    ? (parsed.category as Category)
    : "Other";
  const confidence = typeof parsed.confidence === "number" ? parsed.confidence : 0;

  return { category, confidence };
}
