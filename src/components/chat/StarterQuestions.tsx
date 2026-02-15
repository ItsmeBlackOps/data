"use client";

interface StarterQuestionsProps {
  questions: string[];
  onSelect: (question: string) => void;
}

export function StarterQuestions({
  questions,
  onSelect,
}: StarterQuestionsProps) {
  if (questions.length === 0) return null;

  return (
    <div className="mb-6">
      <p className="text-sm text-muted mb-3">
        Suggested questions for your role:
      </p>
      <div className="flex flex-wrap gap-2">
        {questions.map((q, i) => (
          <button
            key={i}
            onClick={() => onSelect(q)}
            className="text-left px-4 py-2.5 rounded-xl border border-border bg-surface text-sm text-foreground hover:bg-surface-hover hover:border-primary/30 transition-colors"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
