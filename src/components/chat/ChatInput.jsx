import { useState } from 'react';
import { FiSend } from 'react-icons/fi';
import Button from '../ui/Button';
import { LIMITS } from '../../utils/validation';

export default function ChatInput({ onSend, disabled, placeholder }) {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const trimmed = input.trim();
    if (!trimmed || disabled) return;

    if (trimmed.length > LIMITS.CHAT_QUESTION_MAX) {
      setError(`Questions must be ${LIMITS.CHAT_QUESTION_MAX} characters or fewer.`);
      return;
    }

    try {
      await onSend(trimmed);
      setInput('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2">
      <div className="flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder ?? 'Ask a question about your documents...'}
          disabled={disabled}
          maxLength={LIMITS.CHAT_QUESTION_MAX}
          aria-label="Chat message"
          className="flex-1 rounded-xl border border-gray-300 px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:bg-gray-50"
        />
        <Button type="submit" disabled={disabled || !input.trim()} size="lg">
          <FiSend className="h-4 w-4" />
          Send
        </Button>
      </div>
      {error && (
        <p className="text-xs text-red-500" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
