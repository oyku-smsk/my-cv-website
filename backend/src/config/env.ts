import 'dotenv/config';

const DEFAULT_ALLOWED_ORIGIN = 'http://localhost:5173';

function parseAllowedOrigins(raw?: string): string[] {
  if (!raw || !raw.trim()) {
    return [DEFAULT_ALLOWED_ORIGIN];
  }
  return raw
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

export const env = {
  nodeEnv: process.env.NODE_ENV?.trim() || 'development',
  port: Number(process.env.PORT) || 3001,
  geminiApiKey: process.env.GEMINI_API_KEY?.trim() || '',
  geminiModel: process.env.GEMINI_MODEL?.trim() || 'gemini-2.5-flash',
  allowedOrigins: parseAllowedOrigins(process.env.ALLOWED_ORIGIN),
};
