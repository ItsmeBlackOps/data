import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <span className="text-lg font-semibold text-foreground">
            Interview Copilot
          </span>
          <Link
            href="/onboarding"
            className="text-sm text-primary hover:text-primary-hover font-medium"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-2xl text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground leading-tight mb-6">
            Turn your resume into confident interview answers
            <span className="text-primary"> in seconds</span>
          </h1>
          <p className="text-lg text-muted mb-8 max-w-xl mx-auto">
            Upload your resume and job description. Get short, speech-ready,
            first-person answers with evidence from your actual experience.
            Prepare with confidence, not anxiety.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/onboarding"
              className="inline-flex items-center justify-center rounded-lg bg-primary text-white px-7 py-3 text-lg font-medium hover:bg-primary-hover transition-colors"
            >
              Start Interview Prep
            </Link>
            <Link
              href="/onboarding?demo=true"
              className="inline-flex items-center justify-center rounded-lg border border-border text-foreground px-7 py-3 text-lg font-medium hover:bg-surface-hover transition-colors"
            >
              Try a Sample Interview
            </Link>
          </div>
        </div>
      </main>

      {/* Feature cards */}
      <section className="border-t border-border px-6 py-16">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="font-semibold text-foreground mb-2">
              Resume-Grounded Answers
            </h3>
            <p className="text-sm text-muted">
              Every answer is backed by quotes from your resume and the job
              description. No hallucinated claims.
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="font-semibold text-foreground mb-2">
              Instant & Speech-Ready
            </h3>
            <p className="text-sm text-muted">
              Answers stream in under 2 seconds. Short, first-person, and
              designed to be spoken aloud in interviews.
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center mx-auto mb-4">
              <svg className="w-6 h-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
            </div>
            <h3 className="font-semibold text-foreground mb-2">
              Verify & Rehearse
            </h3>
            <p className="text-sm text-muted">
              Expand citations to see exactly what supports each answer.
              Review your session history and practice with confidence.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-6 py-6">
        <div className="max-w-6xl mx-auto text-center text-sm text-muted">
          Interview preparation tool. Not for live interview assistance.
        </div>
      </footer>
    </div>
  );
}
