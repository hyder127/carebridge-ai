/**
 * Simulated RAG chat service.
 * Retrieves answers only from uploaded document content.
 * Prepared for OpenAI API + ChromaDB integration.
 */

import { MOCK_DOCUMENT_CONTENT } from '../utils/constants';
import { validateChatQuestion } from '../utils/validation';
import { sanitizeText } from '../utils/sanitize';
import {
  containsPromptInjection,
  getPromptInjectionResponse,
  sanitizeAssistantContent,
} from '../utils/aiSafety';

const NOT_FOUND_MESSAGE =
  "I couldn't find that information in the uploaded document.";

export async function askQuestion(question, documents) {
  const validatedQuestion = validateChatQuestion(question);
  if (!validatedQuestion) {
    throw new Error('Invalid question.');
  }

  if (containsPromptInjection(validatedQuestion)) {
    const blocked = getPromptInjectionResponse();
    return buildAssistantMessage(blocked.content, blocked.citation);
  }

  await delay(1200);

  const normalizedQuestion = validatedQuestion.toLowerCase();

  for (const doc of documents) {
    const content = MOCK_DOCUMENT_CONTENT[doc.name];
    if (!content) continue;

    const match = findBestMatch(normalizedQuestion, content);
    if (match) {
      return buildAssistantMessage(match.answer, {
        documentName: doc.name,
        page: match.page,
      });
    }
  }

  return buildAssistantMessage(NOT_FOUND_MESSAGE, null);
}

function buildAssistantMessage(content, citation) {
  return {
    id: `msg-${Date.now()}`,
    role: 'assistant',
    content: sanitizeAssistantContent(content),
    citation: citation
      ? {
          documentName: sanitizeText(citation.documentName, 255),
          page: citation.page,
        }
      : null,
    timestamp: new Date().toISOString(),
  };
}

function findBestMatch(question, content) {
  const exactQuestions = {
    'what medications am i taking?': content.keywords.medications,
    'summarize my discharge instructions.':
      content.keywords.discharge ?? content.keywords.summarize,
    'what follow-up appointment do i have?':
      content.keywords.appointment ?? content.keywords.follow,
  };

  if (exactQuestions[question]) {
    return exactQuestions[question];
  }

  for (const [keyword, match] of Object.entries(content.keywords)) {
    if (question.includes(keyword)) {
      return match;
    }
  }

  return null;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
