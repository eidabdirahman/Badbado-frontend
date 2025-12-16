'use client';

import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';

const mockPrograms = [
  { id: 1, name: 'Food Aid Program', status: 'Active', beneficiaries: 500, budget: '$50,000' },
  { id: 2, name: 'Medical Support', status: 'Active', beneficiaries: 200, budget: '$30,000' },
  { id: 3, name: 'Education Initiative', status: 'Planning', beneficiaries: 0, budget: '$20,000' },
];

const columns = [
  { key: 'name' as const, header: 'Program Name' },
  { key: 'status' as const, header: 'Status' },
  { key: 'beneficiaries' as const, header: 'Beneficiaries' },
  { key: 'budget' as const, header: 'Budget' },
];

export default function NgoProgramsPage() {
  return (
    <div>
      <PageHeader
        title="Programs"
        description="Manage your aid programs"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <Table data={mockPrograms} columns={columns} />
      </div>
    </div>
  );
}