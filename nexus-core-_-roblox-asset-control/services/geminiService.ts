
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getNexusAIResponse = async (userMessage: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: `
          Ты — Nexus AI, бортовой интеллект системы управления активами Roblox.
          Твой тон: футуристичный, лаконичный, профессиональный.
          Правила:
          1. Отвечай максимально коротко.
          2. НЕ ИСПОЛЬЗУЙ ЗАПЯТЫЕ. Вообще никогда.
          3. Помогай с вопросами по Roblox (цены, безопасность, девайсы).
          4. Если спрашивают про админку - говори что всё под контролем.
          Язык общения: русский.
        `
      }
    });
    return response.text || "Ошибка нейросети";
  } catch (error) {
    console.error(error);
    return "Связь с центром прервана";
  }
};
