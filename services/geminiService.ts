import { GoogleGenAI, Type, SchemaType } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchGundamDetails = async (gundamName: string, series: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Provide a detailed encyclopedia entry for the mobile suit "${gundamName}" from the series "${series}". 
      Focus on its development history, key battles, pilot information, and technical specifications.`,
      config: {
        systemInstruction: "You are a specialized Gundam Encyclopedia database. You provide accurate, technical, and lore-rich information about Mobile Suits.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            story: {
              type: Type.STRING,
              description: "A comprehensive summary of the mobile suit's history, development, and role in the story (approx 150-200 words).",
            },
            pilot: {
              type: Type.STRING,
              description: "The name of the main pilot(s).",
            },
            specs: {
              type: Type.OBJECT,
              properties: {
                height: { type: Type.STRING },
                weight: { type: Type.STRING },
                powerSource: { type: Type.STRING },
                armor: { type: Type.STRING },
              },
              required: ["height", "weight", "powerSource", "armor"],
            },
            armaments: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "List of main weapons.",
            },
          },
          required: ["story", "pilot", "specs", "armaments"],
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    throw new Error("No data returned");
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
