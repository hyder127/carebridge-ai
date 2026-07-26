import { FiUser, FiCpu } from 'react-icons/fi';
import { formatDateTime } from '../../utils/formatters';
import { sanitizeText, sanitizeFilename } from '../../utils/sanitize';
import { AI_SAFETY_NOTICE } from '../../utils/aiSafety';

function Citation({ citation }) {
  if (!citation) return null;

  const documentName = sanitizeFilename(citation.documentName);
  const page = Number.isInteger(citation.page) ? citation.page : null;

  if (!page) return null;

  return (
    <div className="mt-3 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3">
      <p className="text-xs font-semibold uppercase tracking-wider text-blue-600">
        Source
      </p>
      <p className="mt-1 text-sm font-medium text-gray-900">{documentName}</p>
      <p className="text-sm text-gray-600">Page {page}</p>
    </div>
  );
}

function SafetyNotice() {
  return (
    <p className="mt-3 border-t border-gray-100 pt-2 text-xs leading-relaxed text-gray-500">
      {AI_SAFETY_NOTICE}
    </p>
  );
}

export default function ChatMessage({ message }) {
  const isUser = message.role === 'user';
  const content = sanitizeText(message.content);

  return (
    <div className={`flex gap-3 ${isUser ? 'flex-row-reverse' : ''}`}>
      <div
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
          isUser ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'
        }`}
      >
        {isUser ? <FiUser className="h-4 w-4" /> : <FiCpu className="h-4 w-4" />}
      </div>
      <div className={`max-w-[80%] ${isUser ? 'text-right' : ''}`}>
        <div
          className={`inline-block rounded-2xl px-4 py-3 ${
            isUser
              ? 'bg-blue-600 text-white rounded-br-md'
              : 'bg-white border border-gray-200 text-gray-900 rounded-bl-md shadow-sm'
          }`}
        >
          <p className="text-sm leading-relaxed whitespace-pre-wrap">{content}</p>
          {!isUser && <Citation citation={message.citation} />}
          {!isUser && <SafetyNotice />}
        </div>
        <p className="mt-1 text-xs text-gray-400">
          {formatDateTime(message.timestamp)}
        </p>
      </div>
    </div>
  );
}
