import { GoogleGenAI, type Content } from '@google/genai';
import { env } from '../config/env.js';

export interface ChatTurn {
  role: 'user' | 'assistant';
  content: string;
}

export interface StreamChatParams {
  systemInstruction: string;
  history: ChatTurn[];
  message: string;
  abortSignal?: AbortSignal;
}

let cachedClient: GoogleGenAI | null = null;

function getClient(): GoogleGenAI {
  if (!env.geminiApiKey) {
    throw new Error('GEMINI_API_KEY is not configured');
  }
  if (!cachedClient) {
    cachedClient = new GoogleGenAI({ apiKey: env.geminiApiKey });
  }
  return cachedClient;
}

/** Returns true when a Gemini API key is configured in environment variables. */
export function isLlmConfigured(): boolean {
  return Boolean(env.geminiApiKey);
}

/** Streams assistant reply text chunks from Gemini grounded by the CV system instruction. */
export async function* streamChatReply({
  systemInstruction,
  history,
  message,
  abortSignal,
}: StreamChatParams): AsyncGenerator<string> {
  const ai = getClient();

  const contents: Content[] = [
    ...history.map((turn) => ({
      role: turn.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: turn.content }],
    })),
    {
      role: 'user',
      parts: [{ text: message }],
    },
  ];

  const stream = await ai.models.generateContentStream({
    model: env.geminiModel,
    contents,
    config: {
      systemInstruction,
      temperature: 0.3,
      maxOutputTokens: 700,
      abortSignal,
    },
  });

  for await (const chunk of stream) {
    if (chunk.text) {
      yield chunk.text;
    }
  }
}
