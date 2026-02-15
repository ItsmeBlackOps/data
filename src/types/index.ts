export interface OnboardingData {
  resumeText: string;
  resumeFileName: string;
  jobDescription: string;
  jdFileName?: string;
  companyName: string;
  roleName: string;
  companyRequirements: string;
}

export interface Evidence {
  source: 'resume' | 'job_description' | 'company_info';
  quote: string;
  relevance: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  evidence?: Evidence[];
  rephrasedQuestion?: string;
  verificationPassed?: boolean;
  timestamp: number;
}

export interface HistoryEntry {
  id: string;
  question: string;
  answerId: string;
  timestamp: number;
}

export interface SessionState {
  onboarding: OnboardingData | null;
  messages: ChatMessage[];
  history: HistoryEntry[];
  starterQuestions: string[];
  isOnboardingComplete: boolean;
}

export type SessionAction =
  | { type: 'SET_ONBOARDING'; payload: OnboardingData }
  | { type: 'ADD_MESSAGE'; payload: ChatMessage }
  | { type: 'UPDATE_MESSAGE'; payload: { id: string } & Partial<ChatMessage> }
  | { type: 'SET_STARTER_QUESTIONS'; payload: string[] }
  | { type: 'RESET_SESSION' };
