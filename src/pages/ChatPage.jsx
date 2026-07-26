import { useEffect, useRef, useCallback } from 'react';
import { FiFileText } from 'react-icons/fi';
import Header from '../components/layout/Header';
import Card, { CardHeader, CardBody, CardTitle } from '../components/ui/Card';
import ChatMessage from '../components/chat/ChatMessage';
import ChatInput from '../components/chat/ChatInput';
import ExampleQuestions from '../components/chat/ExampleQuestions';
import DocumentListItem from '../components/documents/DocumentListItem';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import Disclaimer from '../components/ui/Disclaimer';
import { useDocuments } from '../hooks/useDocuments';
import { EXAMPLE_QUESTIONS } from '../utils/constants';

export default function ChatPage() {
  const {
    documents,
    messages,
    askQuestion,
    isChatLoading,
    selectedDocumentId,
    setSelectedDocumentId,
  } = useDocuments();
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isChatLoading]);

  const handleSend = useCallback(
    async (question) => {
      await askQuestion(question);
    },
    [askQuestion]
  );

  return (
    <div>
      <Header
        title="AI Chat"
        subtitle="Ask questions about your uploaded healthcare documents."
      />

      <div className="mb-6">
        <Disclaimer compact />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-base">Uploaded Documents</CardTitle>
            </CardHeader>
            <CardBody className="space-y-1">
              {documents.length === 0 ? (
                <div className="flex flex-col items-center py-8 text-gray-400">
                  <FiFileText className="mb-2 h-8 w-8" />
                  <p className="text-sm">No documents yet</p>
                </div>
              ) : (
                documents.map((doc) => (
                  <DocumentListItem
                    key={doc.id}
                    document={doc}
                    isSelected={selectedDocumentId === doc.id}
                    onClick={() => setSelectedDocumentId(doc.id)}
                  />
                ))
              )}
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-9">
          <Card className="flex h-[calc(100vh-280px)] min-h-[500px] flex-col">
            <CardBody className="flex flex-1 flex-col overflow-hidden p-0">
              <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                {messages.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <div className="mb-6 max-w-lg">
                      <ExampleQuestions
                        questions={EXAMPLE_QUESTIONS}
                        onSelect={handleSend}
                        disabled={isChatLoading || documents.length === 0}
                      />
                    </div>
                    {documents.length === 0 && (
                      <p className="text-sm text-gray-400">
                        Upload a document first to start asking questions.
                      </p>
                    )}
                  </div>
                ) : (
                  <>
                    {messages.map((msg) => (
                      <ChatMessage key={msg.id} message={msg} />
                    ))}
                    {isChatLoading && (
                      <div className="flex items-center gap-3 text-gray-500">
                        <LoadingSpinner size="sm" />
                        <span className="text-sm">Searching your documents...</span>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </>
                )}
              </div>

              <div className="border-t border-gray-100 px-6 py-4">
                <ChatInput
                  onSend={handleSend}
                  disabled={isChatLoading || documents.length === 0}
                />
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
