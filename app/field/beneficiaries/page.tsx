import Link from 'next/link';
import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import { Plus } from 'lucide-react';

const mockBeneficiaries = [
  { id: 1, name: 'Ahmed Hassan', region: 'Mogadishu', status: 'Active', lastAid: '2024-01-10' },
  { id: 2, name: 'Fatima Ali', region: 'Hargeisa', status: 'Active', lastAid: '2024-01-08' },
  { id: 3, name: 'Mohamed Omar', region: 'Kismayo', status: 'Pending', lastAid: '2024-01-05' },
  { id: 4, name: 'Amina Yusuf', region: 'Baidoa', status: 'Active', lastAid: '2024-01-12' },
  { id: 5, name: 'Hassan Ibrahim', region: 'Mogadishu', status: 'Active', lastAid: '2024-01-09' },
];

const columns = [
  { key: 'name' as const, header: 'Name' },
  { key: 'region' as const, header: 'Region' },
  { key: 'status' as const, header: 'Status' },
  { key: 'lastAid' as const, header: 'Last Aid Date' },
];

export default function BeneficiariesPage() {
  return (
    <div>
      <PageHeader
        title="Beneficiaries"
        description="Manage beneficiary records and information"
        actions={
          <Link
            href="/field/beneficiaries/new"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add New Beneficiary
          </Link>
        }
      />
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <Table data={mockBeneficiaries} columns={columns} />
      </div>
    </div>
  );
}