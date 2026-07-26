import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  useEffect,
} from 'react';
import { SEED_DOCUMENTS } from '../utils/constants';
import * as documentService from '../services/documentService';
import * as chatService from '../services/chatService';
import {
  loadChatHistory,
  saveChatHistory,
  loadSelectedDocumentId,
  saveSelectedDocumentId,
} from '../utils/storage';
import { validateChatMessage, validateChatQuestion, validateDocumentId } from '../utils/validation';
import { sanitizeText } from '../utils/sanitize';
import { AI_ERROR_MESSAGE } from '../utils/aiSafety';
import { useAuthContext } from './AuthContext';

const DocumentContext = createContext(null);

function getValidSelectedDocumentId(documents) {
  const storedId = loadSelectedDocumentId();
  if (!storedId) return null;
  return documents.some((doc) => doc.id === storedId) ? storedId : null;
}

export function DocumentProvider({ children }) {
  const { isAuthenticated } = useAuthContext();
  const [documents, setDocuments] = useState(SEED_DOCUMENTS);
  const [messages, setMessages] = useState(() => loadChatHistory());
  const [selectedDocumentId, setSelectedDocumentIdState] = useState(() =>
    getValidSelectedDocumentId(SEED_DOCUMENTS)
  );
  const [isUploading, setIsUploading] = useState(false);
  const [uploadStage, setUploadStage] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);

  const setSelectedDocumentId = useCallback((id) => {
    setSelectedDocumentIdState(validateDocumentId(id));
  }, []);

  useEffect(() => {
    saveChatHistory(messages);
  }, [messages]);

  useEffect(() => {
    saveSelectedDocumentId(selectedDocumentId);
  }, [selectedDocumentId]);

  useEffect(() => {
    if (!isAuthenticated) {
      setDocuments(SEED_DOCUMENTS);
      setMessages([]);
      setSelectedDocumentIdState(null);
    }
  }, [isAuthenticated]);

  const stats = useMemo(
    () => ({
      documentsUploaded: documents.length,
      questionsAsked: messages.filter((m) => m.role === 'user').length,
      aiResponsesGenerated: messages.filter((m) => m.role === 'assistant').length,
    }),
    [documents, messages]
  );

  const uploadDocument = useCallback(async (file) => {
    setIsUploading(true);
    try {
      const newDoc = await documentService.uploadDocument(file, setUploadStage);
      setDocuments((prev) => [newDoc, ...prev]);
      return newDoc;
    } catch (error) {
      throw error instanceof Error ? error : new Error('Upload failed.');
    } finally {
      setIsUploading(false);
      setUploadStage('');
    }
  }, []);

  const askQuestion = useCallback(
    async (question) => {
      const validatedQuestion = validateChatQuestion(question);
      if (!validatedQuestion) {
        throw new Error('Please enter a question up to 500 characters.');
      }

      const userMessage = validateChatMessage({
        id: `msg-${Date.now()}-user`,
        role: 'user',
        content: sanitizeText(validatedQuestion, 500),
        timestamp: new Date().toISOString(),
      });

      if (!userMessage) {
        throw new Error('Invalid question.');
      }

      setMessages((prev) => [...prev, userMessage]);
      setIsChatLoading(true);

      try {
        const response = await chatService.askQuestion(validatedQuestion, documents);
        const safeResponse = validateChatMessage(response);

        if (!safeResponse) {
          throw new Error('Invalid response received.');
        }

        setMessages((prev) => [...prev, safeResponse]);
        return safeResponse;
      } catch {
        const errorMessage = validateChatMessage({
          id: `msg-${Date.now()}-error`,
          role: 'assistant',
          content: AI_ERROR_MESSAGE,
          citation: null,
          timestamp: new Date().toISOString(),
        });

        if (errorMessage) {
          setMessages((prev) => [...prev, errorMessage]);
        }
        throw new Error(AI_ERROR_MESSAGE);
      } finally {
        setIsChatLoading(false);
      }
    },
    [documents]
  );

  const value = {
    documents,
    messages,
    selectedDocumentId,
    setSelectedDocumentId,
    stats,
    isUploading,
    uploadStage,
    isChatLoading,
    uploadDocument,
    askQuestion,
  };

  return (
    <DocumentContext.Provider value={value}>{children}</DocumentContext.Provider>
  );
}

export function useDocumentContext() {
  const context = useContext(DocumentContext);
  if (!context) {
    throw new Error('useDocumentContext must be used within DocumentProvider');
  }
  return context;
}
