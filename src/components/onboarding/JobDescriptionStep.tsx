"use client";

import { useState } from "react";
import { FileUpload } from "@/components/ui/FileUpload";
import { Button } from "@/components/ui/Button";

interface JobDescriptionStepProps {
  jobDescription: string;
  jdFileName?: string;
  onUpdate: (text: string, fileName?: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function JobDescriptionStep({
  jobDescription,
  jdFileName,
  onUpdate,
  onNext,
  onBack,
}: JobDescriptionStepProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"upload" | "paste">(
    jobDescription && !jdFileName ? "paste" : "paste"
  );

  async function handleFileSelect(file: File) {
    setIsUploading(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/parse", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to parse file");
        return;
      }
      onUpdate(data.text, data.fileName);
    } catch {
      setError("Failed to upload file. Please try pasting as text.");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Add the Job Description
        </h2>
        <p className="text-muted">
          Paste the job description or upload it. This helps tailor answers to
          the specific role requirements.
        </p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => setMode("paste")}
          className={`px-4 py-2 text-sm rounded-lg transition-colors ${
            mode === "paste"
              ? "bg-primary text-white"
              : "bg-surface-hover text-muted"
          }`}
        >
          Paste Text
        </button>
        <button
          onClick={() => setMode("upload")}
          className={`px-4 py-2 text-sm rounded-lg transition-colors ${
            mode === "upload"
              ? "bg-primary text-white"
              : "bg-surface-hover text-muted"
          }`}
        >
          Upload File
        </button>
      </div>

      {mode === "paste" ? (
        <textarea
          value={jobDescription}
          onChange={(e) => onUpdate(e.target.value)}
          placeholder="Paste the job description here..."
          rows={10}
          className="w-full rounded-lg border border-border bg-surface p-4 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 resize-y"
        />
      ) : (
        <div>
          <FileUpload
            onFileSelect={handleFileSelect}
            isLoading={isUploading}
            label="Upload job description"
          />
          {jdFileName && (
            <div className="mt-3 flex items-center gap-2 text-sm text-success">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {jdFileName} uploaded successfully
            </div>
          )}
        </div>
      )}

      {error && <p className="text-sm text-error">{error}</p>}

      <div className="flex justify-between">
        <Button variant="secondary" onClick={onBack}>
          Back
        </Button>
        <Button onClick={onNext} disabled={!jobDescription.trim()}>
          Next
        </Button>
      </div>
    </div>
  );
}
