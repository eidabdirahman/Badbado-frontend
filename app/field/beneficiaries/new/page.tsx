import { PageHeader } from '../../../components/PageHeader';

export default function NewBeneficiaryPage() {
  return (
    <div>
      <PageHeader
        title="Add New Beneficiary"
        description="Register a new beneficiary in the system"
      />
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-600">Form to add new beneficiary would go here.</p>
      </div>
    </div>
  );
}