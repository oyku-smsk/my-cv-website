import { Router, type Request, type Response } from 'express';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';
import { isLlmConfigured, streamChatReply } from '../services/llm.js';
import { getCvKnowledge } from '../services/prompt.js';

const MAX_HISTORY_TURNS = 8;

const ChatRequestSchema = z.object({
  message: z
    .string()
    .trim()
    .min(1, 'Please enter a message.')
    .max(600, 'Message is too long (maximum 600 characters).'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().trim().min(1).max(2000),
      })
    )
    .max(20)
    .optional()
    .default([]),
});

const chatRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    error: 'Too many chat requests from this IP. Please try again in a few minutes.',
  },
});

function writeSseEvent(res: Response, payload: Record<string, unknown>): void {
  if (!res.writableEnded) {
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
  }
}

export const chatRouter = Router();

chatRouter.post('/', chatRateLimiter, async (req: Request, res: Response): Promise<void> => {
  const parsed = ChatRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || 'Invalid chat request.',
    });
    return;
  }

  if (!isLlmConfigured()) {
    res.status(503).json({
      error: 'AI assistant is not configured on the server yet (missing GEMINI_API_KEY).',
    });
    return;
  }

  const { message, history } = parsed.data;
  const recentHistory = history.slice(-MAX_HISTORY_TURNS);
  const { systemInstruction } = getCvKnowledge();

  res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.setHeader('X-Accel-Buffering', 'no');
  res.flushHeaders();

  const abortController = new AbortController();
  res.on('close', () => {
    if (!res.writableEnded) {
      abortController.abort();
    }
  });

  try {
    for await (const textChunk of streamChatReply({
      systemInstruction,
      history: recentHistory,
      message,
      abortSignal: abortController.signal,
    })) {
      if (abortController.signal.aborted) {
        break;
      }
      writeSseEvent(res, { type: 'delta', text: textChunk });
    }

    if (!abortController.signal.aborted) {
      writeSseEvent(res, { type: 'done' });
    }
  } catch (error) {
    if (!abortController.signal.aborted) {
      console.error('Chat stream error:', error instanceof Error ? error.message : 'Unknown error');
      writeSseEvent(res, {
        type: 'error',
        message: 'Sorry, I could not generate a response right now. Please try again shortly.',
      });
    }
  } finally {
    if (!res.writableEnded) {
      res.end();
    }
  }
});
