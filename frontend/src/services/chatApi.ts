export interface ChatMessageTurn {
  role: 'user' | 'assistant';
  content: string;
}

interface SsePayload {
  type: 'delta' | 'done' | 'error';
  text?: string;
  message?: string;
}

export interface StreamChatOptions {
  message: string;
  history: ChatMessageTurn[];
  signal?: AbortSignal;
  onDelta: (chunk: string) => void;
}

function getApiBaseUrl(): string {
  const configured = import.meta.env?.VITE_API_URL as string | undefined;
  return configured ? configured.trim().replace(/\/+$/, '') : '';
}

/** Silently wakes up the backend (helpful for sleeping Render free-tier instances). */
export function pingBackendHealth(): void {
  const url = `${getApiBaseUrl()}/api/health`;
  void fetch(url, { method: 'GET' }).catch(() => {
    // Ignore warmup failures; actual chat requests will surface actionable errors.
  });
}

function processSseBlock(block: string, onDelta: (chunk: string) => void): boolean {
  const lines = block.split('\n');
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line.startsWith('data:')) {
      continue;
    }

    const jsonText = line.slice(5).trim();
    if (!jsonText) {
      continue;
    }

    const payload = JSON.parse(jsonText) as SsePayload;
    if (payload.type === 'delta' && payload.text) {
      onDelta(payload.text);
    } else if (payload.type === 'error') {
      throw new Error(payload.message || 'Unable to generate a response.');
    } else if (payload.type === 'done') {
      return true;
    }
  }
  return false;
}

/** Sends a chat turn to /api/chat and streams SSE response chunks. */
export async function streamChatMessage({
  message,
  history,
  signal,
  onDelta,
}: StreamChatOptions): Promise<void> {
  const response = await fetch(`${getApiBaseUrl()}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ message, history }),
    signal,
  });

  if (!response.ok) {
    let errorMessage = `Request failed (${response.status}).`;
    try {
      const body = (await response.json()) as { error?: string };
      if (body.error) {
        errorMessage = body.error;
      }
    } catch {
      // Keep status-based fallback message.
    }
    throw new Error(errorMessage);
  }

  if (!response.body) {
    throw new Error('Streaming response body is unavailable.');
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';

  while (true) {
    const { done, value } = await reader.read();
    if (done) {
      break;
    }

    buffer += decoder.decode(value, { stream: true }).replace(/\r\n/g, '\n');

    let separatorIndex = buffer.indexOf('\n\n');
    while (separatorIndex !== -1) {
      const block = buffer.slice(0, separatorIndex);
      buffer = buffer.slice(separatorIndex + 2);
      const isDone = processSseBlock(block, onDelta);
      if (isDone) {
        return;
      }
      separatorIndex = buffer.indexOf('\n\n');
    }
  }

  if (buffer.trim()) {
    processSseBlock(buffer, onDelta);
  }
}
