import { streamText } from 'ai';
import type { ModelMessage } from '@ai-sdk/provider-utils';
import { chatModel } from '@/lib/llm';
import { buildChatSystemPrompt, buildContextSummary } from '@/lib/prompts';
import type { OnboardingData } from '@/types';

export const maxDuration = 60;

export async function POST(req: Request) {
  const { messages, onboarding } = await req.json() as {
    messages: Array<{ role: 'user' | 'assistant'; content: string }>;
    onboarding: OnboardingData;
  };

  if (!onboarding?.resumeText || !onboarding?.jobDescription) {
    return new Response(
      JSON.stringify({ error: 'Resume and job description are required' }),
      { status: 400, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const systemPrompt = buildChatSystemPrompt(onboarding);

  // Compress context after 3 Q&A pairs to keep token usage manageable
  const userMessageCount = messages.filter(m => m.role === 'user').length;
  const compressedMessages = userMessageCount > 3
    ? buildContextSummary(messages, 2)
    : messages;

  const coreMessages: ModelMessage[] = compressedMessages.map(m => ({
    role: m.role as 'user' | 'assistant',
    content: m.content,
  }));

  const result = streamText({
    model: chatModel,
    system: systemPrompt,
    messages: coreMessages,
  });

  return result.toUIMessageStreamResponse();
}
