import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiArrowRight } from 'react-icons/fi';
import Header from '../components/layout/Header';
import Card, { CardBody } from '../components/ui/Card';
import Button from '../components/ui/Button';
import UploadZone from '../components/upload/UploadZone';
import ProcessingAnimation from '../components/upload/ProcessingAnimation';
import Disclaimer from '../components/ui/Disclaimer';
import { useDocuments } from '../hooks/useDocuments';
import { ROUTES } from '../utils/constants';
import { UPLOAD_ERROR_MESSAGE } from '../utils/aiSafety';

export default function UploadPage() {
  const { uploadDocument, isUploading, uploadStage } = useDocuments();
  const [uploadedDoc, setUploadedDoc] = useState(null);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleFileSelect = async (file) => {
    setError('');
    setUploadedDoc(null);

    try {
      const doc = await uploadDocument(file);
      setUploadedDoc(doc);
    } catch (err) {
      setError(err instanceof Error ? err.message : UPLOAD_ERROR_MESSAGE);
    }
  };

  return (
    <div>
      <Header
        title="Upload Document"
        subtitle="Upload healthcare documents for AI-powered analysis and Q&A."
      />

      <div className="mb-6">
        <Disclaimer compact />
      </div>

      <Card>
        <CardBody>
          {isUploading ? (
            <ProcessingAnimation stage={uploadStage} />
          ) : uploadedDoc ? (
            <div className="flex flex-col items-center py-12">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                <FiCheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">
                Document Ready
              </h3>
              <p className="mt-1 text-sm text-gray-500">{uploadedDoc.name}</p>
              <p className="mt-1 text-sm text-green-600">
                Ready for questions.
              </p>
              <div className="mt-6 flex gap-3">
                <Button onClick={() => navigate(ROUTES.CHAT)}>
                  <FiArrowRight className="h-4 w-4" />
                  Ask AI About This Document
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setUploadedDoc(null);
                  }}
                >
                  Upload Another
                </Button>
              </div>
            </div>
          ) : (
            <>
              <UploadZone onFileSelect={handleFileSelect} disabled={isUploading} />
              {error && (
                <p className="mt-4 text-center text-sm text-red-500" role="alert">
                  {error}
                </p>
              )}
            </>
          )}
        </CardBody>
      </Card>
    </div>
  );
}
