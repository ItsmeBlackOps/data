export const MAX_FILE_SIZE_MB = 5;
export const MAX_FILE_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
export const ACCEPTED_FILE_TYPES = ['.pdf', '.docx'];
export const ACCEPTED_MIME_TYPES = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];
export const ONBOARDING_STEPS = ['Resume', 'Job Description', 'Company Info'] as const;
export const MAX_STARTER_QUESTIONS = 5;
export const COPY_TOAST_DURATION_MS = 2000;
export const MAX_RESUME_CHARS = 12000;
export const MAX_JD_CHARS = 6000;
