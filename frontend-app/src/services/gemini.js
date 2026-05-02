import { GoogleGenerativeAI } from "@google/generative-ai";

// Your API Key
const API_KEY = process.env.REACT_APP_GEMINI_API_KEY || "AIzaSyC8KYxLO7ny1jRWiTfKj_TkraBFRschsNw";

export async function generateSummary(content) {
  if (!API_KEY || API_KEY === "YOUR_API_KEY_HERE") {
    console.error("Gemini API Key is missing.");
    return "API Key missing. Please check your configuration.";
  }

  try {
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({ 
        model: "gemini-1.5-flash",
    });

    const prompt = `Summarize the following document content in a professional and concise way, highlighting the key takeaways: \n\n${content}`;
    
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    return text || "I couldn't generate a summary for this content.";
  } catch (error) {
    console.error("Gemini Service Error:", error);
    if (error.message?.includes("API_KEY_INVALID")) {
        return "Invalid API Key. Please verify your Gemini API key.";
    }
    return "Failed to generate summary. Please check your internet connection or API limits.";
  }
}
