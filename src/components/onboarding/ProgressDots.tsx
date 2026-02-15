"use client";

import { ONBOARDING_STEPS } from "@/lib/constants";
import { cn } from "@/lib/cn";

interface ProgressDotsProps {
  currentStep: number;
}

export function ProgressDots({ currentStep }: ProgressDotsProps) {
  return (
    <div className="flex items-center justify-center gap-3 mb-8">
      {ONBOARDING_STEPS.map((step, i) => (
        <div key={step} className="flex items-center gap-3">
          <div className="flex flex-col items-center gap-1.5">
            <div
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors",
                i < currentStep && "bg-primary text-white",
                i === currentStep && "bg-primary text-white ring-4 ring-primary-light",
                i > currentStep && "bg-border text-muted"
              )}
            >
              {i < currentStep ? (
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                i + 1
              )}
            </div>
            <span
              className={cn(
                "text-xs font-medium",
                i <= currentStep ? "text-foreground" : "text-muted"
              )}
            >
              {step}
            </span>
          </div>
          {i < ONBOARDING_STEPS.length - 1 && (
            <div
              className={cn(
                "w-12 h-0.5 mb-5",
                i < currentStep ? "bg-primary" : "bg-border"
              )}
            />
          )}
        </div>
      ))}
    </div>
  );
}
