import type { Evidence } from '@/types';

interface LLMResponse {
  rephrased_question?: string;
  answer: string;
  evidence_used: Array<{
    source: string;
    quote: string;
    relevance: string;
  }>;
  verification?: {
    direct_start: boolean;
    first_person: boolean;
    word_count_ok: boolean;
    grounded: boolean;
  };
  rewrite_applied?: boolean;
}

export interface ParsedAnswer {
  answer: string;
  rephrasedQuestion?: string;
  evidence: Evidence[];
  verificationPassed: boolean;
}

export function parseAnswerResponse(text: string): ParsedAnswer {
  try {
    // Try to extract JSON from the response - it might be wrapped in ```json blocks
    let jsonStr = text.trim();

    // Remove markdown code fence if present
    const jsonMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/);
    if (jsonMatch) {
      jsonStr = jsonMatch[1].trim();
    }

    const parsed: LLMResponse = JSON.parse(jsonStr);

    const evidence: Evidence[] = (parsed.evidence_used || []).map(e => ({
      source: (['resume', 'job_description', 'company_info'].includes(e.source)
        ? e.source
        : 'resume') as Evidence['source'],
      quote: e.quote || '',
      relevance: e.relevance || '',
    }));

    const verification = parsed.verification;
    const verificationPassed = verification
      ? verification.direct_start && verification.first_person && verification.word_count_ok && verification.grounded
      : true;

    return {
      answer: parsed.answer || text,
      rephrasedQuestion: parsed.rephrased_question,
      evidence,
      verificationPassed,
    };
  } catch {
    // If JSON parsing fails, treat the entire response as the answer
    return {
      answer: text,
      evidence: [],
      verificationPassed: true,
    };
  }
}
