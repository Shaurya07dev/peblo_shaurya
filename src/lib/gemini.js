import { GoogleGenAI } from '@google/genai';

let ai = null;

function getAI() {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is not set');
    }
    ai = new GoogleGenAI({ apiKey });
  }
  return ai;
}

/**
 * Generate a concise summary of note content.
 * @param {string} content - The note content
 * @returns {Promise<string>} Summary text
 */
export async function generateSummary(content) {
  if (!content || content.trim().length === 0) {
    throw new Error('Add some content to generate a summary.');
  }

  const genAI = getAI();
  const response = await genAI.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: `You are a helpful assistant that summarizes notes concisely. 
Summarize the following note in 2-3 sentences, capturing the key points:

${content}`,
  });

  return response.text;
}

/**
 * Extract action items from note content.
 * @param {string} content - The note content
 * @returns {Promise<string>} Action items as bullet points
 */
export async function extractActionItems(content) {
  if (!content || content.trim().length === 0) {
    throw new Error('Add some content to extract action items.');
  }

  const genAI = getAI();
  const response = await genAI.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: `You are a helpful assistant that extracts action items from notes.
Extract all actionable tasks from the following note. Return them as a bullet-point list.
If there are no clear action items, suggest what could be done based on the content.

${content}`,
  });

  return response.text;
}

/**
 * Suggest a title for a note based on its content.
 * @param {string} content - The note content
 * @returns {Promise<string>} Suggested title
 */
export async function suggestTitle(content) {
  if (!content || content.trim().length === 0) {
    throw new Error('Add some content to suggest a title.');
  }

  const genAI = getAI();
  const response = await genAI.models.generateContent({
    model: 'gemini-2.0-flash',
    contents: `You are a helpful assistant that suggests concise, descriptive titles for notes.
Based on the following note content, suggest a single short title (5-8 words max).
Return ONLY the title text, nothing else.

${content}`,
  });

  return response.text.trim();
}
