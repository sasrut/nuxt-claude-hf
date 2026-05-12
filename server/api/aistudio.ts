// server/api/generate-personality.ts
import { defineEventHandler, readBody } from 'h3'; // Nuxt 3 server utilities
import { useRuntimeConfig } from '#imports'; // This specific #imports works for server

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(); // Access runtime config on the server
  console.log('All process.env variables:', process.env);
  const apiKey = config.aiStudioApiKey; // Access the server-only key

  if (!apiKey) {
    console.error('AI Studio API Key is not set in server runtime config.');
    // Return an error response
    return {
      statusCode: 500,
      statusMessage: 'Server configuration error: API Key missing.'
    };
  }

  const body = await readBody(event);
  const prompt = body.prompt;

  if (!prompt) {
    return {
      statusCode: 400,
      statusMessage: 'Bad Request: Prompt is required.'
    };
  }

  // Replace with your actual AI Studio endpoint and request structure.
  const AI_STUDIO_ENDPOINT = 'https://api.aistudio.com/generate'; // Placeholder

  try {
    const response = await fetch(AI_STUDIO_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}` // Using the secure server-only API key
        // Or 'X-API-Key': apiKey, depending on AI Studio
      },
      body: JSON.stringify({
        model: 'text-davinci-003', // Example model, adjust for AI Studio
        prompt: prompt,
        max_tokens: 100, // Aim for ~200 characters (tokens are ~4 chars)
        temperature: 0.7, // Creativity level
        n: 1, // Number of completions to generate
        stop: ["\n"] // Stop at newline, useful for paragraphs
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('AI Studio API Error:', errorData);
      return {
        statusCode: response.status,
        statusMessage: `AI Studio API Error: ${errorData.message || 'Unknown error'}`
      };
    }

    const data = await response.json();
    const generatedText = data.choices[0].text.trim();

    return {
      statusCode: 200,
      data: generatedText.substring(0, 200).trim() // Client-side trim for safety, server can do it too
    };

  } catch (error: any) {
    console.error('Error in server/api/generate-personality:', error);
    return {
      statusCode: 500,
      statusMessage: `Internal Server Error: ${error.message || 'Unknown error'}`
    };
  }
});