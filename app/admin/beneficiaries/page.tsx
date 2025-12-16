'use client';

import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';

const mockBeneficiaries = [
  { id: 1, name: 'Ahmed Hassan', region: 'Mogadishu', status: 'Active', lastAid: '2024-01-15' },
  { id: 2, name: 'Fatima Ali', region: 'Hargeisa', status: 'Active', lastAid: '2024-01-14' },
  { id: 3, name: 'Mohamed Omar', region: 'Kismayo', status: 'Inactive', lastAid: '2024-01-10' },
];

const columns = [
  { key: 'name' as const, header: 'Name' },
  { key: 'region' as const, header: 'Region' },
  { key: 'status' as const, header: 'Status' },
  { key: 'lastAid' as const, header: 'Last Aid' },
];

export default function AdminBeneficiariesPage() {
  return (
    <div>
      <PageHeader
        title="Beneficiaries Management"
        description="Oversee all registered beneficiaries"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <Table data={mockBeneficiaries} columns={columns} />
      </div>
    </div>
  );
}