"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "@/context/SessionContext";
import { ProgressDots } from "@/components/onboarding/ProgressDots";
import { ResumeUploadStep } from "@/components/onboarding/ResumeUploadStep";
import { JobDescriptionStep } from "@/components/onboarding/JobDescriptionStep";
import { CompanyInfoStep } from "@/components/onboarding/CompanyInfoStep";
import type { OnboardingData } from "@/types";

export default function OnboardingPage() {
  const router = useRouter();
  const { dispatch } = useSession();
  const [step, setStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    resumeText: "",
    resumeFileName: "",
    jobDescription: "",
    jdFileName: "",
    companyName: "",
    roleName: "",
    companyRequirements: "",
  });

  function updateField(field: string, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  async function handleFinish() {
    setIsLoading(true);
    try {
      const onboarding: OnboardingData = {
        resumeText: formData.resumeText,
        resumeFileName: formData.resumeFileName,
        jobDescription: formData.jobDescription,
        jdFileName: formData.jdFileName || undefined,
        companyName: formData.companyName,
        roleName: formData.roleName,
        companyRequirements: formData.companyRequirements,
      };

      dispatch({ type: "SET_ONBOARDING", payload: onboarding });

      // Fetch starter questions in the background
      try {
        const res = await fetch("/api/starter-questions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ onboarding }),
        });
        if (res.ok) {
          const data = await res.json();
          dispatch({ type: "SET_STARTER_QUESTIONS", payload: data.questions });
        }
      } catch {
        // Non-critical: starter questions will fall back to empty
      }

      router.push("/chat");
    } catch {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-border px-6 py-4">
        <div className="max-w-2xl mx-auto">
          <span className="text-lg font-semibold text-foreground">
            Interview Copilot
          </span>
        </div>
      </header>

      <main className="flex-1 flex items-start justify-center px-6 py-12">
        <div className="w-full max-w-2xl">
          <ProgressDots currentStep={step} />

          {step === 0 && (
            <ResumeUploadStep
              resumeText={formData.resumeText}
              resumeFileName={formData.resumeFileName}
              onUpdate={(text, fileName) => {
                updateField("resumeText", text);
                updateField("resumeFileName", fileName);
              }}
              onNext={() => setStep(1)}
            />
          )}

          {step === 1 && (
            <JobDescriptionStep
              jobDescription={formData.jobDescription}
              jdFileName={formData.jdFileName}
              onUpdate={(text, fileName) => {
                updateField("jobDescription", text);
                if (fileName) updateField("jdFileName", fileName);
              }}
              onNext={() => setStep(2)}
              onBack={() => setStep(0)}
            />
          )}

          {step === 2 && (
            <CompanyInfoStep
              companyName={formData.companyName}
              roleName={formData.roleName}
              companyRequirements={formData.companyRequirements}
              onUpdate={updateField}
              onFinish={handleFinish}
              onBack={() => setStep(1)}
              isLoading={isLoading}
            />
          )}
        </div>
      </main>
    </div>
  );
}
