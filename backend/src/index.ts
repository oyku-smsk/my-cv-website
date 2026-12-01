import cors from 'cors';
import express, { type NextFunction, type Request, type Response } from 'express';
import helmet from 'helmet';
import { env } from './config/env.js';
import { chatRouter } from './routes/chat.js';
import { isLlmConfigured } from './services/llm.js';
import { getCvKnowledge } from './services/prompt.js';

// Validate CV data and prebuild grounded system prompt at startup.
getCvKnowledge();

const app = express();

// Trust Render's reverse proxy so rate limiting reads the real client IP.
app.set('trust proxy', 1);

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin) {
        callback(null, true);
        return;
      }
      if (env.allowedOrigins.includes('*') || env.allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error('Origin not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
  })
);
app.use(express.json({ limit: '16kb' }));

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'cv-chatbot-api',
    llmConfigured: isLlmConfigured(),
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/chat', chatRouter);

app.use((_req: Request, res: Response) => {
  res.status(404).json({ error: 'Not found' });
});

app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  if (err.message === 'Origin not allowed by CORS') {
    res.status(403).json({ error: 'CORS origin denied' });
    return;
  }
  console.error('Unhandled server error:', err.message);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(env.port, () => {
  console.log(
    `CV backend listening on http://localhost:${env.port} (LLM configured: ${isLlmConfigured()})`
  );
});
