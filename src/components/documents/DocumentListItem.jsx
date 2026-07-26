import { FiFile, FiFileText } from 'react-icons/fi';
import { cn } from '../../utils/formatters';

export default function DocumentListItem({ document, isSelected, onClick }) {
  const Icon = document.type === 'PDF' ? FiFileText : FiFile;

  return (
    <button
      onClick={onClick}
      className={cn(
        'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition-all duration-200',
        isSelected
          ? 'bg-blue-100 text-blue-900'
          : 'text-gray-700 hover:bg-gray-100'
      )}
    >
      <Icon className={cn('h-5 w-5 shrink-0', isSelected ? 'text-blue-600' : 'text-gray-400')} />
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium">{document.name}</p>
        <p className="text-xs text-gray-500">{document.type}</p>
      </div>
    </button>
  );
}
