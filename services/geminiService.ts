
import { GoogleGenAI } from "@google/genai";

export const generateSlogan = async (): Promise<string> => {
    // This is a placeholder for a real API key which should be handled via environment variables
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        console.warn("API_KEY environment variable not set. Using a mock response.");
        return "Your chance to win big is here!";
    }

    try {
        const ai = new GoogleGenAI({ apiKey });
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: "Generate a short, catchy, and exciting slogan for a crypto lottery on the blockchain. Keep it under 10 words.",
            config: {
                temperature: 0.9,
                topP: 1,
                topK: 1,
                maxOutputTokens: 100,
            }
        });
        
        // Remove potential markdown and quotes
        return response.text.replace(/["*]/g, '').trim();
    } catch (error) {
        console.error("Error calling Gemini API:", error);
        return "Enter the lottery and change your life!";
    }
};
