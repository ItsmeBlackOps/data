import type { OnboardingData } from '@/types';
import { MAX_RESUME_CHARS, MAX_JD_CHARS } from './constants';

export function buildChatSystemPrompt(onboarding: OnboardingData): string {
  const resume = onboarding.resumeText.slice(0, MAX_RESUME_CHARS);
  const jd = onboarding.jobDescription.slice(0, MAX_JD_CHARS);

  return `You are an expert interview coach. Your job is to help the candidate prepare confident, first-person interview answers grounded strictly in their resume and the job description.

## CANDIDATE'S RESUME
${resume}

## JOB DESCRIPTION
${jd}

${onboarding.companyRequirements ? `## COMPANY CONTEXT\nCompany: ${onboarding.companyName}\nRole: ${onboarding.roleName}\nAdditional context: ${onboarding.companyRequirements}` : `## COMPANY CONTEXT\nCompany: ${onboarding.companyName}\nRole: ${onboarding.roleName}`}

## YOUR INSTRUCTIONS
For each interview question, you MUST respond with valid JSON in this exact format (no other text outside the JSON):

\`\`\`json
{
  "rephrased_question": "A clearer version of the question if needed, or the original question",
  "answer": "A short, first-person, speech-ready answer in markdown. 40-100 words. Start directly with the answer (no preamble like 'Sure' or 'Great question'). Use the STAR method when appropriate. Every claim must be backed by the resume or JD.",
  "evidence_used": [
    {
      "source": "resume",
      "quote": "Exact quote from the resume that supports this answer",
      "relevance": "Brief explanation of why this evidence supports the answer"
    },
    {
      "source": "job_description",
      "quote": "Exact quote from the JD that this answer addresses",
      "relevance": "Brief explanation of the connection"
    }
  ],
  "verification": {
    "direct_start": true,
    "first_person": true,
    "word_count_ok": true,
    "grounded": true
  },
  "rewrite_applied": false
}
\`\`\`

## RULES
1. Answer MUST start directly—no filler phrases.
2. Answer MUST be in first person ("I led...", "In my role...").
3. Answer MUST be 40-100 words, concise and speech-ready.
4. Every factual claim MUST have a matching quote in evidence_used.
5. evidence_used MUST contain 2-5 items, using actual quotes from the resume or JD.
6. If you cannot find supporting evidence, set the source to "resume" or "job_description" and note in relevance that it's inferred.
7. If the answer doesn't meet rules 1-4 on first draft, rewrite it and set rewrite_applied to true.
8. Always return valid JSON only. No text before or after the JSON.`;
}

export function buildStarterQuestionsPrompt(onboarding: OnboardingData): string {
  const resume = onboarding.resumeText.slice(0, 4000);
  const jd = onboarding.jobDescription.slice(0, 3000);

  return `Based on this resume and job description, generate 5 highly relevant interview questions that a candidate should prepare for. The questions should be specific to the role and the candidate's experience—not generic.

## RESUME (excerpt)
${resume}

## JOB DESCRIPTION (excerpt)
${jd}

## ROLE
${onboarding.roleName} at ${onboarding.companyName}

Return a JSON array of exactly 5 question strings. No other text.
Example: ["Tell me about a time you...", "How would you approach...", ...]`;
}

export function buildContextSummary(
  messages: Array<{ role: string; content: string }>,
  maxPairs: number = 2
): Array<{ role: string; content: string }> {
  // Keep only the last N Q&A pairs to compress context
  const result: Array<{ role: string; content: string }> = [];
  let pairCount = 0;

  for (let i = messages.length - 1; i >= 0; i--) {
    if (messages[i].role === 'user') pairCount++;
    if (pairCount > maxPairs) break;
    result.unshift(messages[i]);
  }

  return result;
}
