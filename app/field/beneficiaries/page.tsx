'use client';

import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import { mockBeneficiaries } from '../../lib/data';

const columns = [
  { key: 'name' as const, header: 'Name' },
  { key: 'region' as const, header: 'Region' },
  { key: 'phone' as const, header: 'Phone' },
  { key: 'status' as const, header: 'Status' },
];

export default function FieldBeneficiariesPage() {
  return (
    <div>
      <PageHeader
        title="Beneficiaries"
        description="Manage beneficiaries in your region"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <Table data={mockBeneficiaries} columns={columns} />
      </div>
    </div>
  );
}