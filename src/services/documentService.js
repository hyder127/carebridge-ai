/**
 * Simulated document service.
 * Prepared for FastAPI + PostgreSQL + ChromaDB integration.
 */

import { SEED_DOCUMENTS, UPLOAD_STAGES } from '../utils/constants';
import { generateId, getFileType, formatFileSize } from '../utils/formatters';
import { validateUploadedFile } from '../utils/validation';
import { sanitizeFilename } from '../utils/sanitize';

export async function fetchDocuments() {
  await delay(400);
  return [...SEED_DOCUMENTS];
}

export async function uploadDocument(file, onStageChange) {
  const validationError = validateUploadedFile(file);
  if (validationError) {
    throw new Error(validationError);
  }

  for (const stage of UPLOAD_STAGES) {
    onStageChange(stage.label);
    if (stage.duration > 0) {
      await delay(stage.duration);
    }
  }

  const safeName = sanitizeFilename(file.name);

  const newDoc = {
    id: generateId('doc'),
    name: safeName,
    type: getFileType(safeName),
    uploadDate: new Date().toISOString(),
    size: formatFileSize(file.size),
    status: 'ready',
  };

  return newDoc;
}

export async function getDocumentById(id, documents) {
  await delay(200);
  return documents.find((doc) => doc.id === id) ?? null;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
