import { FiMessageCircle } from 'react-icons/fi';

export default function ExampleQuestions({ questions, onSelect, disabled }) {
  return (
    <div className="space-y-3">
      <p className="text-sm font-medium text-gray-500">Try asking:</p>
      <div className="flex flex-wrap gap-2">
        {questions.map((question) => (
          <button
            key={question}
            onClick={() => onSelect(question)}
            disabled={disabled}
            className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm text-blue-700 transition-colors duration-200 hover:bg-blue-100 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <FiMessageCircle className="h-3.5 w-3.5" />
            {question}
          </button>
        ))}
      </div>
    </div>
  );
}
