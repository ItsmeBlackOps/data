import { generateText } from 'ai';
import { chatModel } from '@/lib/llm';
import { buildStarterQuestionsPrompt } from '@/lib/prompts';
import type { OnboardingData } from '@/types';

export const maxDuration = 30;

export async function POST(req: Request) {
  try {
    const { onboarding } = await req.json() as { onboarding: OnboardingData };

    if (!onboarding?.resumeText || !onboarding?.jobDescription) {
      return Response.json(
        { error: 'Resume and job description are required' },
        { status: 400 }
      );
    }

    const prompt = buildStarterQuestionsPrompt(onboarding);

    const { text } = await generateText({
      model: chatModel,
      prompt,
    });

    let questions: string[];
    try {
      let jsonStr = text.trim();
      const jsonMatch = jsonStr.match(/```(?:json)?\s*([\s\S]*?)```/);
      if (jsonMatch) {
        jsonStr = jsonMatch[1].trim();
      }
      questions = JSON.parse(jsonStr);
      if (!Array.isArray(questions)) {
        throw new Error('Response is not an array');
      }
      questions = questions.filter(q => typeof q === 'string').slice(0, 5);
    } catch {
      questions = [
        `Tell me about your experience relevant to the ${onboarding.roleName} role.`,
        "Describe a challenging project you led and its outcome.",
        "How do you handle tight deadlines and competing priorities?",
        "What's your approach to collaborating with cross-functional teams?",
        "Why are you interested in this role and company?",
      ];
    }

    return Response.json({ questions });
  } catch (error) {
    console.error('Starter questions error:', error);
    return Response.json(
      { error: 'Failed to generate starter questions' },
      { status: 500 }
    );
  }
}
