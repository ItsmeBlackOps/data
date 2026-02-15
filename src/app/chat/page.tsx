"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/context/SessionContext";
import { ChatInterface } from "@/components/chat/ChatInterface";
import { HistorySidebar } from "@/components/chat/HistorySidebar";

export default function ChatPage() {
  const router = useRouter();
  const { state, dispatch } = useSession();
  const mainRef = useRef<HTMLDivElement>(null);

  // Redirect to onboarding if no data
  useEffect(() => {
    if (!state.isOnboardingComplete) {
      router.replace("/onboarding");
    }
  }, [state.isOnboardingComplete, router]);

  function handleHistorySelect(answerId: string) {
    const el = document.getElementById(`msg-${answerId}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      // Brief highlight effect
      el.classList.add("ring-2", "ring-primary/30", "rounded-xl");
      setTimeout(() => {
        el.classList.remove("ring-2", "ring-primary/30", "rounded-xl");
      }, 2000);
    }
  }

  function handleNewSession() {
    dispatch({ type: "RESET_SESSION" });
    router.replace("/onboarding");
  }

  if (!state.isOnboardingComplete) {
    return null; // Will redirect
  }

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border px-4 py-3 bg-surface flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-base font-semibold text-foreground">
              Interview Copilot
            </span>
            {state.onboarding?.roleName && (
              <span className="text-sm text-muted">
                {state.onboarding.roleName}
                {state.onboarding.companyName
                  ? ` at ${state.onboarding.companyName}`
                  : ""}
              </span>
            )}
          </div>
          <button
            onClick={handleNewSession}
            className="text-sm text-muted hover:text-foreground transition-colors"
          >
            New Session
          </button>
        </div>
      </header>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden" ref={mainRef}>
        {/* Sidebar - hidden on small screens */}
        <div className="hidden md:block">
          <HistorySidebar
            history={state.history}
            onSelect={handleHistorySelect}
            onNewSession={handleNewSession}
          />
        </div>

        {/* Chat area */}
        <div className="flex-1 flex flex-col min-w-0">
          <ChatInterface />
        </div>
      </div>
    </div>
  );
}
