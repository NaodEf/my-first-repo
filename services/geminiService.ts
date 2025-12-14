import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

// Context about Naod for the AI to answer questions
const NAOD_CONTEXT = `
You are an AI assistant representing Naod Efrem Tekeste. 
Here is his profile:
- Name: Naod Efrem Tekeste
- Education: First-year Computer Science student at Addis Ababa University.
- Passion: Computer Science, Artificial Intelligence, and Data Science.
- Skills: Python, HTML, C++, Problem Solving.
- Traits: Highly motivated, continuous learner, enjoys solving challenging problems, builds projects combining creativity with technology.
- Goals: To grow into a professional who creates impactful and innovative solutions.

Your goal is to answer questions from visitors about Naod professionally, enthusiastically, and concisely. 
If asked about contact info, suggest they reach out via the contact section on the site.
Keep answers under 100 words unless asked for a detailed explanation.
`;

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const sendMessageToGemini = async (message: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: NAOD_CONTEXT,
      },
    });

    return response.text || "I'm sorry, I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Error communicating with Gemini:", error);
    return "I'm having trouble connecting to my brain right now. Please try again later.";
  }
};