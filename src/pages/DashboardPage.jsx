import { useNavigate } from 'react-router-dom';
import { FiFileText, FiMessageSquare, FiCpu, FiUpload, FiMessageCircle } from 'react-icons/fi';
import Header from '../components/layout/Header';
import StatCard from '../components/ui/StatCard';
import Card, { CardHeader, CardBody, CardTitle } from '../components/ui/Card';
import Button from '../components/ui/Button';
import DocumentTable from '../components/documents/DocumentTable';
import Disclaimer from '../components/ui/Disclaimer';
import { useAuth } from '../hooks/useAuth';
import { useDocuments } from '../hooks/useDocuments';
import { ROUTES } from '../utils/constants';

export default function DashboardPage() {
  const { user } = useAuth();
  const { documents, stats } = useDocuments();
  const navigate = useNavigate();

  const recentDocuments = documents.slice(0, 5);

  return (
    <div>
      <Header
        title={`Welcome back, ${user?.name?.split(' ')[0] ?? 'there'}`}
        subtitle="Here's an overview of your healthcare documents and AI interactions."
      />

      <div className="mb-6">
        <Disclaimer compact />
      </div>

      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard
          title="Documents Uploaded"
          value={stats.documentsUploaded}
          icon={FiFileText}
          color="blue"
        />
        <StatCard
          title="Questions Asked"
          value={stats.questionsAsked}
          icon={FiMessageSquare}
          color="purple"
        />
        <StatCard
          title="AI Responses Generated"
          value={stats.aiResponsesGenerated}
          icon={FiCpu}
          color="green"
        />
      </div>

      <div className="mb-8 flex flex-wrap gap-3">
        <Button onClick={() => navigate(ROUTES.UPLOAD)}>
          <FiUpload className="h-4 w-4" />
          Upload Document
        </Button>
        <Button variant="secondary" onClick={() => navigate(ROUTES.CHAT)}>
          <FiMessageCircle className="h-4 w-4" />
          Ask AI
        </Button>
        <Button variant="secondary" onClick={() => navigate(ROUTES.DOCUMENTS)}>
          <FiFileText className="h-4 w-4" />
          View Documents
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent Documents</CardTitle>
        </CardHeader>
        <CardBody className="p-0">
          <DocumentTable documents={recentDocuments} />
        </CardBody>
      </Card>
    </div>
  );
}
