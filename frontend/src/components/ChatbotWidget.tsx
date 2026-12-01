import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUp, RotateCcw, Sparkles, Square, X } from 'lucide-react';
import { streamChatMessage, type ChatMessageTurn } from '../services/chatApi';
import type { ChatbotConfig } from '../types/cv';
import { MessageContent } from './MessageContent';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isError?: boolean;
}

interface ChatbotWidgetProps {
  config: ChatbotConfig;
  isOpen: boolean;
  queuedPrompt: string | null;
  onOpen: () => void;
  onClose: () => void;
  onConsumeQueuedPrompt: () => void;
}

const MAX_MESSAGE_LENGTH = 600;

function createId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/** Floating editorial AI assistant drawer with live SSE streaming and starter prompts. */
export function ChatbotWidget({
  config,
  isOpen,
  queuedPrompt,
  onOpen,
  onClose,
  onConsumeQueuedPrompt,
}: ChatbotWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'assistant',
      content: config.welcomeMessage,
    },
  ]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const messagesRef = useRef<ChatMessage[]>(messages);
  messagesRef.current = messages;

  const isStreamingRef = useRef(isStreaming);
  isStreamingRef.current = isStreaming;

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  useEffect(() => {
    if (isOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [isOpen]);

  const sendMessage = useCallback(async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isStreamingRef.current) {
      return;
    }

    const history: ChatMessageTurn[] = messagesRef.current
      .filter((msg) => msg.id !== 'welcome' && !msg.isError && msg.content.trim().length > 0)
      .slice(-8)
      .map((msg) => ({ role: msg.role, content: msg.content }));

    const userMessage: ChatMessage = {
      id: createId(),
      role: 'user',
      content: trimmed,
    };
    const assistantId = createId();

    setMessages((prev) => [
      ...prev,
      userMessage,
      { id: assistantId, role: 'assistant', content: '' },
    ]);
    setInput('');
    setIsStreaming(true);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      await streamChatMessage({
        message: trimmed,
        history,
        signal: controller.signal,
        onDelta: (chunk) => {
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantId
                ? { ...msg, content: msg.content + chunk }
                : msg
            )
          );
        },
      });
    } catch (error) {
      if (controller.signal.aborted) {
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantId && !msg.content
              ? { ...msg, content: 'Response stopped.' }
              : msg
          )
        );
      } else {
        const messageText =
          error instanceof Error
            ? error.message
            : 'Unable to reach the AI assistant right now.';
        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantId
              ? { ...msg, content: messageText, isError: true }
              : msg
          )
        );
      }
    } finally {
      abortControllerRef.current = null;
      setIsStreaming(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen && queuedPrompt && !isStreamingRef.current) {
      const promptToSend = queuedPrompt;
      onConsumeQueuedPrompt();
      void sendMessage(promptToSend);
    }
  }, [isOpen, queuedPrompt, onConsumeQueuedPrompt, sendMessage]);

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    void sendMessage(input);
  }

  function handleStop() {
    abortControllerRef.current?.abort();
  }

  function handleReset() {
    abortControllerRef.current?.abort();
    setIsStreaming(false);
    setMessages([
      {
        id: 'welcome',
        role: 'assistant',
        content: config.welcomeMessage,
      },
    ]);
  }

  const hasUserMessages = messages.some((msg) => msg.role === 'user');

  return (
    <div className="no-print fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {isOpen ? (
        <section
          aria-label={config.assistantName}
          className="flex h-[min(560px,calc(100vh-5rem))] w-[min(390px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-hairline bg-canvas shadow-[0_24px_60px_rgba(30,27,24,0.14)]"
        >
          <header className="flex items-center justify-between border-b border-hairline bg-surface px-5 py-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full border border-blush-200 bg-blush-50 text-blush-600">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <h2 className="font-serif text-base font-medium text-ink">
                  {config.assistantName}
                </h2>
                <p className="text-[11px] text-ink-muted">
                  CV-grounded · Gemini AI
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleReset}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="cursor-pointer rounded-full p-2 text-ink-muted transition-colors hover:bg-cream hover:text-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                title="Close assistant"
                aria-label="Close assistant"
                className="cursor-pointer rounded-full p-2 text-ink-muted transition-colors hover:bg-cream hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </header>

          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${
                      isUser
                        ? 'rounded-br-sm bg-ink text-canvas'
                        : msg.isError
                          ? 'rounded-bl-sm border border-blush-200 bg-blush-50 text-ink'
                          : 'rounded-bl-sm border border-hairline bg-surface text-ink'
                    }`}
                  >
                    {isUser ? (
                      <p className="text-[13.5px] leading-relaxed">{msg.content}</p>
                    ) : msg.content ? (
                      <MessageContent text={msg.content} />
                    ) : (
                      <div className="flex items-center gap-1.5 py-1" aria-label="Thinking">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blush-400" />
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blush-400 [animation-delay:150ms]" />
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-blush-400 [animation-delay:300ms]" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {!hasUserMessages && config.suggestedQuestions.length > 0 ? (
              <div className="pt-1">
                <p className="mb-2 text-[11px] font-medium tracking-[0.12em] text-ink-muted uppercase">
                  Suggested questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {config.suggestedQuestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => void sendMessage(question)}
                      className="cursor-pointer rounded-full border border-hairline bg-surface px-3 py-1.5 text-left text-xs text-ink transition-colors hover:border-blush-200 hover:bg-blush-50/70"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div ref={messagesEndRef} />
          </div>

          <form
            onSubmit={handleSubmit}
            className="border-t border-hairline bg-surface px-4 py-3"
          >
            <div className="flex items-center gap-2 rounded-full border border-hairline bg-canvas px-3.5 py-1.5 focus-within:border-blush-400">
              <input
                ref={inputRef}
                type="text"
                value={input}
                maxLength={MAX_MESSAGE_LENGTH}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about experience, skills, projects..."
                aria-label="Ask a question about this CV"
                className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink-muted/70 focus:outline-none"
              />
              {isStreaming ? (
                <button
                  type="button"
                  onClick={handleStop}
                  aria-label="Stop generating"
                  className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-blush-50 text-blush-600 transition-colors hover:bg-blush-100"
                >
                  <Square className="h-3 w-3 fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send message"
                  className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-ink text-canvas transition-colors hover:bg-[#322C28] disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="mt-1.5 flex items-center justify-between px-1 text-[10.5px] text-ink-muted">
              <span>Answers strictly from CV data.</span>
              {input.length > 450 ? (
                <span>
                  {input.length}/{MAX_MESSAGE_LENGTH}
                </span>
              ) : null}
            </div>
          </form>
        </section>
      ) : (
        <button
          type="button"
          onClick={onOpen}
          className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full border border-hairline bg-ink px-5 py-3 text-sm font-medium text-canvas shadow-[0_12px_30px_rgba(30,27,24,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#322C28]"
        >
          <Sparkles className="h-4 w-4 text-blush-200 transition-transform duration-200 group-hover:scale-110" />
          <span>Ask AI Assistant</span>
        </button>
      )}
    </div>
  );
}
