"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { CloseIcon, SparkAiIcon } from "@/components/Icons";
import { profile } from "@/data/profile";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  isError?: boolean;
}

const INITIAL_GREETING: ChatMessage = {
  id: "greeting",
  role: "assistant",
  content: `Hello! I'm ${profile.name}'s portfolio assistant. Ask me about her teaching experience, research & patents, technical skills, or academic qualifications.`,
};

const SUGGESTED_QUESTIONS = [
  "What are your main skills?",
  "Tell me about your patents and publications",
  "What is your teaching experience?",
];

const MAX_INPUT_CHARS = 500;

function ChatBubbleIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M21 12a8.5 8.5 0 01-8.5 8.5c-1.4 0-2.8-.34-4-.95L4 21l1.45-4.2A8.5 8.5 0 1121 12z"
        strokeLinejoin="round"
      />
      <path d="M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01" strokeLinecap="round" strokeWidth="2.4" />
    </svg>
  );
}

function SendIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
      className={className}
    >
      <path d="M22 2L11 13" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 2L15 22l-4-9-9-4 20-7z" strokeLinejoin="round" />
    </svg>
  );
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const toggleButtonRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const messageSeqRef = useRef(0);

  function createId(prefix: string) {
    messageSeqRef.current += 1;
    return `${prefix}-${messageSeqRef.current}`;
  }

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    messagesEndRef.current?.scrollIntoView({
      behavior: reduced ? "auto" : "smooth",
      block: "end",
    });
  }, [messages, isLoading, isOpen]);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  async function sendMessage(rawText: string) {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const clipped = trimmed.slice(0, MAX_INPUT_CHARS);
    const userMessage: ChatMessage = {
      id: createId("user"),
      role: "user",
      content: clipped,
    };

    const nextHistory = [...messages, userMessage];
    setMessages(nextHistory);
    setInput("");
    setIsLoading(true);

    // Send only non-greeting, non-error conversation messages (last 6)
    const apiMessages = nextHistory
      .filter((m) => m.id !== INITIAL_GREETING.id && !m.isError)
      .slice(-6)
      .map((m) => ({
        role: m.role,
        content: m.content.slice(0, MAX_INPUT_CHARS),
      }));

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages }),
      });

      const data = (await response.json().catch(() => null)) as
        | { reply?: string; error?: string }
        | null;

      if (!response.ok || !data?.reply) {
        const errorText =
          data?.error ||
          "Sorry, I could not get a response right now. Please try again or use the Contact form.";
        setMessages((prev) => [
          ...prev,
          {
            id: createId("err"),
            role: "assistant",
            content: errorText,
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: createId("assistant"),
          role: "assistant",
          content: data.reply as string,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: createId("err"),
          role: "assistant",
          content:
            "Network error while contacting the assistant. Please check your connection or use the Contact form.",
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      void sendMessage(input);
    }
  }

  const hasUserMessages = messages.some((m) => m.role === "user");

  return (
    <>
      {isOpen && (
        <section
          id="portfolio-chat-panel"
          role="dialog"
          aria-label={`Chat with ${profile.name}'s portfolio assistant`}
          className="fixed inset-x-3 bottom-20 z-50 flex max-h-[min(76dvh,540px)] flex-col overflow-hidden rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] shadow-[var(--shadow-card)] sm:inset-x-auto sm:right-6 sm:bottom-22 sm:w-[390px]"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-mint)] px-4 py-3.5">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)]">
                <SparkAiIcon className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <h2 className="truncate text-sm font-extrabold text-[var(--ink-primary)]">
                  Ask About {profile.shortBrand}
                </h2>
                <p className="truncate text-[11px] font-medium text-[var(--ink-secondary)]">
                  CV &amp; Research Assistant
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false);
                toggleButtonRef.current?.focus();
              }}
              aria-label="Close chat panel"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card-elevated)] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)]"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-[13px] ${
                      isUser
                        ? "rounded-br-xs bg-[var(--cta-bg)] font-medium text-[var(--cta-ink)]"
                        : msg.isError
                          ? "rounded-bl-xs border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--ink-primary)]"
                          : "rounded-bl-xs border border-[var(--border-subtle)] bg-[var(--bg-mint-subtle)] text-[var(--ink-primary)]"
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              );
            })}

            {!hasUserMessages && !isLoading && (
              <div className="pt-1">
                <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[var(--ink-muted)]">
                  Suggested questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_QUESTIONS.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => void sendMessage(question)}
                      className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1.5 text-left text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--bg-mint)]"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isLoading && (
              <div className="flex justify-start" aria-live="polite" aria-label="Assistant is typing">
                <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-xs border border-[var(--border-subtle)] bg-[var(--bg-mint-subtle)] px-4 py-3">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--ink-secondary)] motion-reduce:animate-none" />
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--ink-secondary)] [animation-delay:150ms] motion-reduce:animate-none" />
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--ink-secondary)] [animation-delay:300ms] motion-reduce:animate-none" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)] p-3"
          >
            <div className="flex items-center gap-2">
              <label htmlFor="portfolio-chat-input" className="sr-only">
                Ask a question about {profile.name}
              </label>
              <input
                ref={inputRef}
                id="portfolio-chat-input"
                type="text"
                maxLength={MAX_INPUT_CHARS}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleInputKeyDown}
                disabled={isLoading}
                placeholder="Ask about skills, research, teaching..."
                className="min-h-11 flex-1 rounded-full border border-[var(--border-card)] bg-[var(--bg-card)] px-4 py-2 text-xs text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] disabled:opacity-60 sm:text-sm"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                aria-label="Send message"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--cta-bg)] text-[var(--cta-ink)] transition-colors hover:bg-[var(--cta-hover)] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <SendIcon className="h-4 w-4" />
              </button>
            </div>
            {input.length > 420 && (
              <p className="mt-1 px-2 text-right font-mono text-[10px] text-[var(--ink-muted)]">
                {input.length}/{MAX_INPUT_CHARS}
              </p>
            )}
          </form>
        </section>
      )}

      {/* Floating Toggle Button */}
      <button
        ref={toggleButtonRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="portfolio-chat-panel"
        aria-label={isOpen ? "Close portfolio assistant" : "Open portfolio assistant"}
        className="fixed bottom-4 right-4 z-50 inline-flex h-12 items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--cta-bg)] px-4 text-xs font-extrabold uppercase tracking-[0.08em] text-[var(--cta-ink)] shadow-[var(--shadow-card)] transition-transform duration-200 hover:-translate-y-0.5 sm:bottom-6 sm:right-6"
      >
        {isOpen ? (
          <>
            <CloseIcon className="h-4 w-4" />
            <span>Close</span>
          </>
        ) : (
          <>
            <ChatBubbleIcon className="h-4 w-4 text-[var(--accent)]" />
            <span>Ask AI</span>
          </>
        )}
      </button>
    </>
  );
}
