"use client";

import { cn } from "@/lib/cn";

interface HistoryEntry {
  id: string;
  question: string;
  timestamp: number;
  answerId: string;
}

interface HistorySidebarProps {
  history: HistoryEntry[];
  activeId?: string;
  onSelect: (answerId: string) => void;
  onNewSession: () => void;
}

export function HistorySidebar({
  history,
  activeId,
  onSelect,
  onNewSession,
}: HistorySidebarProps) {
  function formatTime(ts: number) {
    const d = new Date(ts);
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  }

  return (
    <aside className="w-72 border-r border-border bg-surface flex flex-col h-full">
      <div className="px-4 py-3 border-b border-border flex items-center justify-between">
        <h2 className="text-sm font-semibold text-foreground">History</h2>
        <button
          onClick={onNewSession}
          className="text-xs text-primary hover:text-primary-hover font-medium"
        >
          New Session
        </button>
      </div>
      <div className="flex-1 overflow-y-auto">
        {history.length === 0 ? (
          <p className="text-xs text-muted px-4 py-6 text-center">
            Your Q&A history will appear here.
          </p>
        ) : (
          <div className="py-2">
            {history.map((entry) => (
              <button
                key={entry.id}
                onClick={() => onSelect(entry.answerId)}
                className={cn(
                  "w-full text-left px-4 py-3 hover:bg-surface-hover transition-colors border-l-2",
                  activeId === entry.answerId
                    ? "border-l-primary bg-primary-light/30"
                    : "border-l-transparent"
                )}
              >
                <p className="text-sm text-foreground line-clamp-2 mb-1">
                  {entry.question}
                </p>
                <p className="text-xs text-muted">
                  {formatTime(entry.timestamp)}
                </p>
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
}
