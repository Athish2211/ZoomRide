import { GoogleGenerativeAI } from "@google/generative-ai";

export const geminiService = {
  async chat(prompt, contextData) {
    try {
      const genAI = new GoogleGenerativeAI(process.env.GOOGLE_AI_STUDIO_API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
      
      const systemInstruction = "You are a finance assistant for ZoomRide. Analyse ride spend data and flag anomalies. Be concise. Always cite specific numbers. Here is the context data: " + JSON.stringify(contextData);
      
      const result = await model.generateContent({
          contents: [{ role: 'user', parts: [{ text: systemInstruction + '\n\nUser Query: ' + prompt }] }]
      });
      return result.response.text();
    } catch (e) {
      console.error(e);
      return "Error calling Gemini API: " + e.message;
    }
  }
};
