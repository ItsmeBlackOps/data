"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";

interface ToastProps {
  message: string;
  duration?: number;
  onDone: () => void;
}

export function Toast({ message, duration = 2000, onDone }: ToastProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), duration - 300);
    const doneTimer = setTimeout(onDone, duration);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [duration, onDone]);

  return (
    <div
      className={cn(
        "fixed bottom-6 right-6 z-50 px-4 py-3 rounded-lg bg-foreground text-background text-sm font-medium shadow-lg",
        exiting ? "toast-exit" : "toast-enter"
      )}
    >
      {message}
    </div>
  );
}
