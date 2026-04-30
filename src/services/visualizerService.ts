import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function transformSpace(dataUrl: string, theme: string) {
  const mimeType = dataUrl.split(';')[0].split(':')[1];
  const base64Data = dataUrl.split(',')[1];
  
  const imagePart = {
    inlineData: {
      mimeType: mimeType || "image/jpeg",
      data: base64Data,
    },
  };

  const textPart = {
    text: `ACT AS AN INTERIOR DESIGNER FOR B JOSEPH COMPANY LTD.
    TASK: TRANSFORM THE PROVIDED ROOM PHOTO.
    THEME: ${theme}
    
    SPECIFIC MODIFICATIONS:
    - Walls: Professional screeding and premium ${theme} colors.
    - Ceiling: Luxury modern POP ceiling installation with recessed lighting.
    - Consistency: Keep furniture and architectural layout identical.
    - Output: Generate the high-quality finished version.`,
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: { parts: [imagePart, textPart] },
    });

    const parts = response.candidates?.[0]?.content?.parts;
    if (parts) {
      for (const part of parts) {
        if (part.inlineData) {
          return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
        }
      }
    }
    
    const refusal = parts?.find(p => p.text)?.text;
    if (refusal) {
      throw new Error(`AI Service: ${refusal.slice(0, 100)}...`);
    }
    
    throw new Error("Transformation failed. No image returned.");
  } catch (error) {
    console.error("AI Transformation Error Details:", error);
    throw error;
  }
}
