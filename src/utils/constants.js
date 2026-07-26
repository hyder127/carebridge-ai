export const APP_NAME = 'CareBridge AI';
export const APP_TAGLINE = 'Patient Document Navigator';

export const EDUCATIONAL_DISCLAIMER =
  'CareBridge AI is for educational purposes only. It does not diagnose diseases, recommend treatments, prescribe medication, or replace licensed healthcare professionals. Always consult a qualified healthcare provider for medical advice.';

export const ACCEPTED_FILE_TYPES = {
  'application/pdf': '.pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
};

export const ACCEPTED_EXTENSIONS = ['.pdf', '.docx'];

export const UPLOAD_STAGES = [
  { label: 'Uploading...', duration: 1200 },
  { label: 'Extracting text...', duration: 1800 },
  { label: 'Preparing document...', duration: 1500 },
  { label: 'Ready for questions.', duration: 0 },
];

export const EXAMPLE_QUESTIONS = [
  'What medications am I taking?',
  'Summarize my discharge instructions.',
  'What follow-up appointment do I have?',
];

export const API_BASE_URL = '/api';

export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  UPLOAD: '/upload',
  CHAT: '/chat',
  DOCUMENTS: '/documents',
};

export { MOCK_DOCUMENT_CONTENT, SEED_DOCUMENTS } from '../data/mockDocuments';
