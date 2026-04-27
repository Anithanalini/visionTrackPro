import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface DetectionResult {
  matchFound: boolean;
  confidence: number;
  location: string;
  timestamp: string;
  status: 'active' | 'resolved' | 'pending';
  riskLevel: 'high' | 'medium' | 'low';
}

export async function analyzeMedia(fileName: string, fileType: string): Promise<DetectionResult[]> {
  const prompt = `Analyze this simulated media upload for VisionTrack Pro. 
  File Name: ${fileName}
  File Type: ${fileType}
  
  Generate 3-5 realistic "unauthorized usage" detections found across the web for this piece of content.
  The results should feel like real tracking data from a sports media protection platform.
  Include platforms like X (Twitter), Instagram, Reddit, and unauthorized streaming sites.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              matchFound: { type: Type.BOOLEAN },
              confidence: { type: Type.NUMBER },
              location: { type: Type.STRING },
              timestamp: { type: Type.STRING },
              status: { type: Type.STRING, enum: ['active', 'resolved', 'pending'] },
              riskLevel: { type: Type.STRING, enum: ['high', 'medium', 'low'] }
            },
            required: ['matchFound', 'confidence', 'location', 'timestamp', 'status', 'riskLevel']
          }
        }
      }
    });

    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("AI Analysis failed:", error);
    return [];
  }
}
