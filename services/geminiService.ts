
import { GoogleGenAI } from "@google/genai";
import { AiAction } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const getPrompt = (code: string, action: AiAction): string => {
  switch (action) {
    case AiAction.GENERATE:
      return `Generate a complete, functional code snippet based on the following request. The code should be well-commented and ready to use. Only provide the code block itself, without any extra explanatory text before or after the code.
      
      Request: "${code}"`;

    case AiAction.EXPLAIN:
      return `Provide a clear, concise, and detailed explanation for the following code snippet. Break down the logic step-by-step, explain the purpose of key functions and variables, and describe the overall functionality.

      Code:
      \`\`\`
      ${code}
      \`\`\``;

    case AiAction.REFACTOR:
      return `Refactor the following code to improve performance, readability, and maintainability. Apply modern best practices. Provide only the refactored code block, followed by a brief, bulleted list of the key changes you made.

      Original Code:
      \`\`\`
      ${code}
      \`\`\``;

    case AiAction.FIX_BUGS:
      return `Identify and fix any bugs or logical errors in the following code. The corrected code should be fully functional. Provide only the corrected code block, followed by a brief explanation of the bug and the fix.

      Buggy Code:
      \`\`\`
      ${code}
      \`\`\``;
    
    case AiAction.TRANSLATE:
        return `Translate the following code snippet based on the instructions provided in the prompt (e.g., "Translate to Python"). Provide only the translated code block, without any extra explanation.

        Code and Instructions:
        \`\`\`
        ${code}
        \`\`\``;

    default:
      throw new Error('Invalid action');
  }
};

export const runCodeAI = async (code: string, action: AiAction): Promise<string> => {
  const prompt = getPrompt(code, action);
  
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-pro',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error('Gemini API Error:', error);
    throw new Error('Failed to get response from AI. Please check your API key and network connection.');
  }
};
