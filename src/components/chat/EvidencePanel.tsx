"use client";

import { useState } from "react";
import type { Evidence } from "@/types";
import { cn } from "@/lib/cn";

interface EvidencePanelProps {
  evidence: Evidence[];
}

export function EvidencePanel({ evidence }: EvidencePanelProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showAll, setShowAll] = useState(false);

  if (!evidence || evidence.length === 0) return null;

  const displayEvidence = showAll ? evidence : evidence.slice(0, 5);
  const hasMore = evidence.length > 5;

  const sourceLabel = (source: Evidence["source"]) => {
    switch (source) {
      case "resume":
        return "Resume";
      case "job_description":
        return "JD";
      case "company_info":
        return "Company";
      default:
        return source;
    }
  };

  const sourceBg = (source: Evidence["source"]) => {
    switch (source) {
      case "resume":
        return "bg-blue-100 text-blue-700";
      case "job_description":
        return "bg-green-100 text-green-700";
      case "company_info":
        return "bg-purple-100 text-purple-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="mt-2">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2 text-xs text-muted hover:text-foreground transition-colors"
      >
        <svg
          className={cn(
            "w-3.5 h-3.5 transition-transform",
            isExpanded && "rotate-90"
          )}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 5l7 7-7 7"
          />
        </svg>
        <span>
          Evidence ({evidence.length} source{evidence.length !== 1 ? "s" : ""})
        </span>
      </button>

      <div
        className={cn(
          "evidence-panel",
          isExpanded ? "expanded" : "collapsed"
        )}
      >
        <div className="mt-2 space-y-2">
          {displayEvidence.map((item, i) => (
            <div
              key={i}
              className="bg-surface-hover rounded-lg p-3 text-sm"
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span
                  className={cn(
                    "px-2 py-0.5 rounded text-xs font-medium",
                    sourceBg(item.source)
                  )}
                >
                  {sourceLabel(item.source)}
                </span>
                <span className="text-xs text-muted">{item.relevance}</span>
              </div>
              <blockquote className="border-l-2 border-border pl-3 text-sm text-foreground/80 italic">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
            </div>
          ))}
          {hasMore && !showAll && (
            <button
              onClick={() => setShowAll(true)}
              className="text-xs text-primary hover:text-primary-hover font-medium"
            >
              Show {evidence.length - 5} more...
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
