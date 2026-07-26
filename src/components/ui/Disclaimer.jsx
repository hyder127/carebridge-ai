import { FiAlertCircle } from 'react-icons/fi';
import { EDUCATIONAL_DISCLAIMER } from '../../utils/constants';

export default function Disclaimer({ compact = false }) {
  return (
    <div
      className={`flex gap-3 rounded-lg border border-amber-200 bg-amber-50 ${
        compact ? 'p-3' : 'p-4'
      }`}
    >
      <FiAlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
      <p className={`text-amber-800 ${compact ? 'text-xs' : 'text-sm'} leading-relaxed`}>
        {EDUCATIONAL_DISCLAIMER}
      </p>
    </div>
  );
}
