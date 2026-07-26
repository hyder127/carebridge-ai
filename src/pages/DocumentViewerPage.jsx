import { FiFileText, FiCalendar, FiTag } from 'react-icons/fi';
import Header from '../components/layout/Header';
import Card, { CardHeader, CardBody, CardTitle } from '../components/ui/Card';
import DocumentTable from '../components/documents/DocumentTable';
import Badge from '../components/ui/Badge';
import Disclaimer from '../components/ui/Disclaimer';
import { useDocuments } from '../hooks/useDocuments';
import { formatDate, formatDateTime } from '../utils/formatters';
import { MOCK_DOCUMENT_CONTENT } from '../utils/constants';

export default function DocumentViewerPage() {
  const { documents, selectedDocumentId, setSelectedDocumentId } = useDocuments();

  const selectedDoc = documents.find((d) => d.id === selectedDocumentId) ?? documents[0] ?? null;
  const docContent = selectedDoc ? MOCK_DOCUMENT_CONTENT[selectedDoc.name] : null;

  return (
    <div>
      <Header
        title="Document Viewer"
        subtitle="Browse and select your uploaded healthcare documents."
      />

      <div className="mb-6">
        <Disclaimer compact />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Card>
            <CardHeader>
              <CardTitle>All Documents</CardTitle>
            </CardHeader>
            <CardBody className="p-0">
              <DocumentTable
                documents={documents}
                onSelect={setSelectedDocumentId}
                selectedId={selectedDoc?.id}
              />
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-5">
          <Card className="h-full">
            <CardHeader>
              <CardTitle>Document Details</CardTitle>
            </CardHeader>
            <CardBody>
              {selectedDoc ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50">
                      <FiFileText className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{selectedDoc.name}</h3>
                      <Badge variant="info" className="mt-1">
                        {selectedDoc.type}
                      </Badge>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <FiCalendar className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-500">Upload Date:</span>
                      <span className="font-medium text-gray-900">
                        {formatDateTime(selectedDoc.uploadDate)}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <FiTag className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-500">File Type:</span>
                      <span className="font-medium text-gray-900">{selectedDoc.type}</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <FiFileText className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-500">Size:</span>
                      <span className="font-medium text-gray-900">{selectedDoc.size}</span>
                    </div>
                  </div>

                  {docContent && (
                    <div>
                      <h4 className="mb-3 text-sm font-semibold text-gray-700">
                        Document Preview
                      </h4>
                      <div className="max-h-64 space-y-3 overflow-y-auto rounded-lg bg-gray-50 p-4">
                        {Object.entries(docContent.pages).map(([page, text]) => (
                          <div key={page}>
                            <p className="mb-1 text-xs font-semibold text-blue-600">
                              Page {page}
                            </p>
                            <p className="text-sm leading-relaxed text-gray-700">{text}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex flex-col items-center py-12 text-gray-400">
                  <FiFileText className="mb-3 h-10 w-10" />
                  <p className="text-sm">Select a document to view details</p>
                </div>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
