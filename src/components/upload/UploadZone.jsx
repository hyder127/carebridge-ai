import { FiUploadCloud } from 'react-icons/fi';
import { ACCEPTED_EXTENSIONS } from '../../utils/constants';

export default function UploadZone({ onFileSelect, disabled }) {
  const handleDrop = (e) => {
    e.preventDefault();
    if (disabled) return;
    const file = e.dataTransfer.files[0];
    if (file) onFileSelect(file);
  };

  const handleChange = (e) => {
    const file = e.target.files[0];
    if (file) onFileSelect(file);
  };

  return (
    <div
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      className={`relative flex flex-col items-center justify-center rounded-xl border-2 border-dashed p-12 transition-colors duration-200 ${
        disabled
          ? 'border-gray-200 bg-gray-50 cursor-not-allowed'
          : 'border-blue-300 bg-blue-50/30 hover:border-blue-400 hover:bg-blue-50/50 cursor-pointer'
      }`}
    >
      <input
        type="file"
        accept={ACCEPTED_EXTENSIONS.join(',')}
        onChange={handleChange}
        disabled={disabled}
        className="absolute inset-0 cursor-pointer opacity-0 disabled:cursor-not-allowed"
      />
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100">
        <FiUploadCloud className="h-8 w-8 text-blue-600" />
      </div>
      <p className="mt-4 text-lg font-medium text-gray-900">
        Drop your document here
      </p>
      <p className="mt-1 text-sm text-gray-500">or click to browse</p>
      <p className="mt-3 text-xs text-gray-400">
        Supported formats: PDF, DOCX
      </p>
    </div>
  );
}
