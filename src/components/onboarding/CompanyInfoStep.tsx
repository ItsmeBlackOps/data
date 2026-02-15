"use client";

import { Button } from "@/components/ui/Button";
import { LoadingSpinner } from "@/components/ui/LoadingSpinner";

interface CompanyInfoStepProps {
  companyName: string;
  roleName: string;
  companyRequirements: string;
  onUpdate: (field: string, value: string) => void;
  onFinish: () => void;
  onBack: () => void;
  isLoading: boolean;
}

export function CompanyInfoStep({
  companyName,
  roleName,
  companyRequirements,
  onUpdate,
  onFinish,
  onBack,
  isLoading,
}: CompanyInfoStepProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Company & Role Details
        </h2>
        <p className="text-muted">
          Add context about the company and role to personalize your answers.
          Only the role name is required.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label htmlFor="companyName" className="block text-sm font-medium text-foreground mb-1.5">
            Company Name
          </label>
          <input
            id="companyName"
            type="text"
            value={companyName}
            onChange={(e) => onUpdate("companyName", e.target.value)}
            placeholder="e.g. Acme Corp"
            className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        <div>
          <label htmlFor="roleName" className="block text-sm font-medium text-foreground mb-1.5">
            Role / Job Title <span className="text-error">*</span>
          </label>
          <input
            id="roleName"
            type="text"
            value={roleName}
            onChange={(e) => onUpdate("roleName", e.target.value)}
            placeholder="e.g. Senior Product Manager"
            className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
        </div>

        <div>
          <label htmlFor="companyRequirements" className="block text-sm font-medium text-foreground mb-1.5">
            Company Culture / Requirements{" "}
            <span className="text-muted font-normal">(optional)</span>
          </label>
          <textarea
            id="companyRequirements"
            value={companyRequirements}
            onChange={(e) => onUpdate("companyRequirements", e.target.value)}
            placeholder="e.g. Fast-moving startup culture. Values rapid iteration and data-driven decisions."
            rows={3}
            className="w-full rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 resize-y"
          />
          <p className="text-xs text-muted mt-1">2-3 sentences to guide tone and focus</p>
        </div>
      </div>

      <div className="flex justify-between">
        <Button variant="secondary" onClick={onBack} disabled={isLoading}>
          Back
        </Button>
        <Button onClick={onFinish} disabled={!roleName.trim() || isLoading}>
          {isLoading ? (
            <span className="flex items-center gap-2">
              <LoadingSpinner className="h-4 w-4" />
              Setting up...
            </span>
          ) : (
            "Start Interview"
          )}
        </Button>
      </div>
    </div>
  );
}
