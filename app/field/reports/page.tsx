import { PageHeader } from '../../components/PageHeader';

export default function FieldReportsPage() {
  return (
    <div>
      <PageHeader
        title="Reports"
        description="Generate and view field operation reports"
      />
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-600">Field reports and analytics would go here.</p>
      </div>
    </div>
  );
}