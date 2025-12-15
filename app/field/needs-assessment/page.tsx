import { PageHeader } from '../../components/PageHeader';

export default function NeedsAssessmentPage() {
  return (
    <div>
      <PageHeader
        title="Needs Assessment"
        description="Conduct and manage beneficiary needs assessments"
      />
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-600">Needs assessment tools and forms would go here.</p>
      </div>
    </div>
  );
}