"use client";

import { useState } from "react";
import { FileUpload } from "@/components/ui/FileUpload";
import { Button } from "@/components/ui/Button";

interface ResumeUploadStepProps {
  resumeText: string;
  resumeFileName: string;
  onUpdate: (text: string, fileName: string) => void;
  onNext: () => void;
}

export function ResumeUploadStep({
  resumeText,
  resumeFileName,
  onUpdate,
  onNext,
}: ResumeUploadStepProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState("");
  const [mode, setMode] = useState<"upload" | "paste">(
    resumeText && !resumeFileName ? "paste" : "upload"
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
          Add Your Resume
        </h2>
        <p className="text-muted">
          Upload a PDF/DOCX or paste your resume text. This will be used to
          ground your interview answers.
        </p>
      </div>

      <div className="flex gap-2">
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
      </div>

      {mode === "upload" ? (
        <div>
          <FileUpload
            onFileSelect={handleFileSelect}
            isLoading={isUploading}
            label="Upload your resume"
          />
          {resumeFileName && (
            <div className="mt-3 flex items-center gap-2 text-sm text-success">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              {resumeFileName} uploaded successfully
            </div>
          )}
        </div>
      ) : (
        <textarea
          value={resumeText}
          onChange={(e) => onUpdate(e.target.value, "")}
          placeholder="Paste your resume text here..."
          rows={10}
          className="w-full rounded-lg border border-border bg-surface p-4 text-sm text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 resize-y"
        />
      )}

      {error && <p className="text-sm text-error">{error}</p>}

      {resumeText && (
        <div className="bg-surface-hover rounded-lg p-4">
          <p className="text-xs text-muted mb-2">Preview ({resumeText.length} characters extracted)</p>
          <p className="text-sm text-foreground line-clamp-4">{resumeText}</p>
        </div>
      )}

      <div className="flex justify-end">
        <Button onClick={onNext} disabled={!resumeText.trim()}>
          Next
        </Button>
      </div>
    </div>
  );
}
