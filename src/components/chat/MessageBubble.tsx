"use client";

import { MarkdownRenderer } from "./MarkdownRenderer";
import { EvidencePanel } from "./EvidencePanel";
import type { Evidence } from "@/types";
import { cn } from "@/lib/cn";

interface MessageBubbleProps {
  role: "user" | "assistant";
  content: string;
  evidence?: Evidence[];
  isStreaming?: boolean;
  verificationPassed?: boolean;
}

export function MessageBubble({
  role,
  content,
  evidence,
  isStreaming,
  verificationPassed,
}: MessageBubbleProps) {
  const isUser = role === "user";

  return (
    <div
      className={cn(
        "flex w-full mb-4",
        isUser ? "justify-end" : "justify-start"
      )}
    >
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-3",
          isUser
            ? "bg-primary text-white"
            : "bg-surface border border-border text-foreground"
        )}
      >
        {isUser ? (
          <p className="text-sm">{content}</p>
        ) : (
          <div className="text-sm">
            <div className={cn(isStreaming && "streaming-cursor")}>
              <MarkdownRenderer content={content} />
            </div>
            {!isStreaming && verificationPassed !== undefined && (
              <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-border">
                {verificationPassed ? (
                  <>
                    <svg className="w-3.5 h-3.5 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-xs text-success">Verified</span>
                  </>
                ) : (
                  <>
                    <svg className="w-3.5 h-3.5 text-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z" />
                    </svg>
                    <span className="text-xs text-warning">May include generic content</span>
                  </>
                )}
              </div>
            )}
            {!isStreaming && evidence && evidence.length > 0 && (
              <EvidencePanel evidence={evidence} />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
