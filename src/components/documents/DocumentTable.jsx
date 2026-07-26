import { FiFileText } from 'react-icons/fi';
import Badge from '../ui/Badge';
import { formatDate } from '../../utils/formatters';

export default function DocumentTable({ documents, onSelect, selectedId }) {
  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-400">
        <FiFileText className="mb-3 h-10 w-10" />
        <p className="text-sm">No documents uploaded yet.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-gray-100 text-xs font-medium uppercase tracking-wider text-gray-500">
            <th className="px-4 py-3">Document</th>
            <th className="px-4 py-3">Type</th>
            <th className="px-4 py-3">Uploaded</th>
            <th className="px-4 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-50">
          {documents.map((doc) => (
            <tr
              key={doc.id}
              onClick={() => onSelect?.(doc.id)}
              className={`transition-colors duration-150 ${
                onSelect ? 'cursor-pointer hover:bg-blue-50/50' : ''
              } ${selectedId === doc.id ? 'bg-blue-50' : ''}`}
            >
              <td className="px-4 py-3">
                <div className="flex items-center gap-2">
                  <FiFileText className="h-4 w-4 text-blue-500" />
                  <span className="font-medium text-gray-900">{doc.name}</span>
                </div>
              </td>
              <td className="px-4 py-3 text-gray-600">{doc.type}</td>
              <td className="px-4 py-3 text-gray-600">{formatDate(doc.uploadDate)}</td>
              <td className="px-4 py-3">
                <Badge variant={doc.status === 'ready' ? 'success' : 'warning'}>
                  {doc.status === 'ready' ? 'Ready' : 'Processing'}
                </Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
