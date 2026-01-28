import { GoogleGenAI } from "@google/genai";

export const getCreativeAdvise = async (topic: string) => {
  // Safe access to environment variables
  const apiKey = typeof process !== 'undefined' ? process.env?.API_KEY : undefined;
  
  if (!apiKey) {
    console.warn("Gemini API Key is missing. AIChat will use fallback responses.");
    return "أهلاً بك! أنا المساعد الذكي لإبراهيم. حالياً أنا في مرحلة العصف الذهني، ولكن يمكنك التواصل مع إبراهيم مباشرة عبر وسائل التواصل المتاحة لمناقشة مشروعك!";
  }

  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are an AI assistant for Ibrahim kolaghci, a 20-year-old professional video editor with more than one year of experience. 
      The user is asking: "${topic}". 
      Provide a brief, professional, and creative response (max 100 words) that showcases Ibrahim's expertise in Real Estate, Motion Graphics, or Advertising. 
      Maintain a confident, helpful tone. Respond in the language used by the user.`,
      config: {
        temperature: 0.7,
      }
    });

    return response.text || "هذا سؤال رائع! إبراهيم لديه خبرة واسعة في هذا المجال ويسعده مناقشة التفاصيل معك.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "أنا حالياً أقوم بتجهيز بعض الأفكار السينمائية الجديدة! إبراهيم جاهز لبدء مشروعك، لا تتردد في مراسلته عبر قسم الاتصال.";
  }
};
