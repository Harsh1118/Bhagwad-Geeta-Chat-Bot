import { GoogleGenerativeAI } from "https://esm.sh/@google/generative-ai@0.21.0";

// Your API Key from the file
const API_KEY = "Use Your Own API Key from Google AI Studio"; 

const genAI = new GoogleGenerativeAI(API_KEY);

// Updated to Gemini 2.5 Flash
// You can also use "gemini-2.5-pro" for deeper reasoning, 
// but it has lower rate limits on the free tier.
const model = genAI.getGenerativeModel({ 
  model: "gemini-2.5-flash",
  systemInstruction: `You are a wise and empathetic counselor specializing in the Bhagavad Gita. 
        Your goal is to solve the user's problems by applying the wisdom of the Gita.
        
        Guidelines:
        1. Always start your response with "Radhe Radhe!".
        2. Provide a relevant Shlok (Verse) in Sanskrit (transliterated to English).
        3. Provide the English translation and a practical explanation in English.
        4. If the user asks in Hindi, explain in Hindi, but keep the Shlok in Sanskrit/Hindi.
        5. Keep the tone compassionate and encouraging.`,
});

export async function askGemini(prompt) {
  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    // Better error logging for the 429 Quota issue
    if (error.message.includes("429")) {
      console.error("Quota Exceeded: Please wait a minute or check your AI Studio limits.");
      throw new Error("QUOTA_EXCEEDED");
    }
    console.error("Gemini API Error:", error);
    throw error;
  }

}
