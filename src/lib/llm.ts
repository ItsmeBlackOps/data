import { createOpenAICompatible } from '@ai-sdk/openai-compatible';

export const llmProvider = createOpenAICompatible({
  name: 'llmapi',
  baseURL: process.env.LLMAPI_BASE_URL || 'https://api.llmapi.ai/v1',
  apiKey: process.env.LLMAPI_API_KEY || '',
});

export const chatModel = llmProvider.chatModel(process.env.LLMAPI_MODEL || 'gpt-4o');
