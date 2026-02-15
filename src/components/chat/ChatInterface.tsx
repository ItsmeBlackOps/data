"use client";

import { useChat } from "@ai-sdk/react";
import { useRef, useEffect, useState, useCallback } from "react";
import { useSession } from "@/context/SessionContext";
import { MessageBubble } from "./MessageBubble";
import { StarterQuestions } from "./StarterQuestions";
import { Toast } from "@/components/ui/Toast";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";
import { parseAnswerResponse } from "@/lib/format-evidence";
import type { Evidence } from "@/types";
import { COPY_TOAST_DURATION_MS } from "@/lib/constants";

interface ParsedMessageData {
  evidence: Evidence[];
  parsedAnswer: string;
  verificationPassed: boolean;
}

export function ChatInterface() {
  const { state, dispatch } = useSession();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showToast, setShowToast] = useState(false);
  const [parsedMessages, setParsedMessages] = useState<
    Record<string, ParsedMessageData>
  >({});
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const {
    messages,
    input,
    setInput,
    append,
    isLoading,
    error,
    reload,
  } = useChat({
    api: "/api/chat",
    body: { onboarding: state.onboarding },
    onFinish: (message) => {
      // Parse the completed assistant message for evidence
      const parsed = parseAnswerResponse(message.content);
      setParsedMessages((prev) => ({
        ...prev,
        [message.id]: {
          evidence: parsed.evidence,
          parsedAnswer: parsed.answer,
          verificationPassed: parsed.verificationPassed,
        },
      }));

      // Add to session history
      const lastUserMsg = messages.filter((m) => m.role === "user").pop();
      if (lastUserMsg) {
        dispatch({
          type: "ADD_MESSAGE",
          payload: {
            id: message.id,
            role: "assistant",
            content: parsed.answer,
            evidence: parsed.evidence,
            verificationPassed: parsed.verificationPassed,
            timestamp: Date.now(),
          },
        });
      }
    },
  });

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Handle CTRL+SHIFT+C / CMD+SHIFT+C to copy latest answer
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      const isMac = navigator.platform.toUpperCase().includes("MAC");
      const modifier = isMac ? e.metaKey : e.ctrlKey;

      if (modifier && e.shiftKey && e.key === "C") {
        e.preventDefault();
        const lastAssistant = [...messages]
          .reverse()
          .find((m) => m.role === "assistant");
        if (lastAssistant) {
          const parsed = parsedMessages[lastAssistant.id];
          const textToCopy = parsed
            ? parsed.parsedAnswer
            : lastAssistant.content;
          navigator.clipboard.writeText(textToCopy).then(() => {
            setShowToast(true);
          });
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [messages, parsedMessages]);

  const handleStarterSelect = useCallback(
    (question: string) => {
      append({ role: "user", content: question });
      // Track in session
      dispatch({
        type: "ADD_MESSAGE",
        payload: {
          id: `user-${Date.now()}`,
          role: "user",
          content: question,
          timestamp: Date.now(),
        },
      });
    },
    [append, dispatch]
  );

  function handleSend() {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    dispatch({
      type: "ADD_MESSAGE",
      payload: {
        id: `user-${Date.now()}`,
        role: "user",
        content: trimmed,
        timestamp: Date.now(),
      },
    });
    append({ role: "user", content: trimmed });
    setInput("");
  }

  function getDisplayContent(msg: { id: string; role: string; content: string }) {
    if (msg.role === "assistant" && parsedMessages[msg.id]) {
      return parsedMessages[msg.id].parsedAnswer;
    }
    return msg.content;
  }

  const showStarters = messages.length === 0 && state.starterQuestions.length > 0;

  return (
    <div className="flex flex-col h-full">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-3xl mx-auto">
          {showStarters && (
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-foreground mb-1">
                Ready to practice
              </h2>
              <p className="text-sm text-muted mb-4">
                {state.onboarding?.roleName
                  ? `Preparing for: ${state.onboarding.roleName}${state.onboarding.companyName ? ` at ${state.onboarding.companyName}` : ""}`
                  : "Select a question or type your own"}
              </p>
              <StarterQuestions
                questions={state.starterQuestions}
                onSelect={handleStarterSelect}
              />
            </div>
          )}

          {messages.length === 0 && !showStarters && (
            <div className="text-center py-16">
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Ask an interview question
              </h2>
              <p className="text-sm text-muted">
                Type a question below to get a tailored, speech-ready answer.
              </p>
            </div>
          )}

          {messages.map((msg, i) => {
            const isLastAssistant =
              msg.role === "assistant" && i === messages.length - 1;
            const isStreaming = isLastAssistant && isLoading;
            const parsed = parsedMessages[msg.id];

            return (
              <div key={msg.id} id={`msg-${msg.id}`}>
                <MessageBubble
                  role={msg.role as "user" | "assistant"}
                  content={getDisplayContent(msg)}
                  evidence={parsed?.evidence}
                  isStreaming={isStreaming}
                  verificationPassed={parsed?.verificationPassed}
                />
              </div>
            );
          })}

          {isLoading && messages[messages.length - 1]?.role === "user" && (
            <div className="flex justify-start mb-4">
              <div className="bg-surface border border-border rounded-2xl px-4 py-3">
                <LoadingSpinner className="h-4 w-4" />
              </div>
            </div>
          )}

          {error && (
            <div className="flex justify-center mb-4">
              <div className="bg-error/10 border border-error/30 rounded-lg px-4 py-3 text-sm text-error max-w-md text-center">
                <p className="mb-2">Failed to generate answer. Please try again.</p>
                <button
                  onClick={() => reload()}
                  className="text-sm font-medium text-primary hover:text-primary-hover"
                >
                  Retry
                </button>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input area */}
      <div className="border-t border-border px-4 py-3 bg-surface">
        <div className="flex items-end gap-2 max-w-3xl mx-auto">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Ask an interview question..."
            rows={1}
            className="flex-1 rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
            style={{
              height: "auto",
              maxHeight: "150px",
            }}
            onInput={(e) => {
              const el = e.target as HTMLTextAreaElement;
              el.style.height = "auto";
              el.style.height = Math.min(el.scrollHeight, 150) + "px";
            }}
          />
          <button
            onClick={handleSend}
            disabled={!input.trim() || isLoading}
            className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
              input.trim() && !isLoading
                ? "bg-primary text-white hover:bg-primary-hover"
                : "bg-border text-muted cursor-not-allowed"
            }`}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
              />
            </svg>
          </button>
        </div>
        <p className="text-xs text-muted text-center mt-2">
          Press Enter to send.{" "}
          <span className="hidden sm:inline">
            Ctrl+Shift+C to copy the latest answer.
          </span>
        </p>
      </div>

      {/* Copy toast */}
      {showToast && (
        <Toast
          message="Answer copied!"
          duration={COPY_TOAST_DURATION_MS}
          onDone={() => setShowToast(false)}
        />
      )}
    </div>
  );
}
