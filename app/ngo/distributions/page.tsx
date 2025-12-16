'use client';

import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';

const mockDistributions = [
  { id: 1, program: 'Food Aid Program', region: 'Mogadishu', amount: '1000kg', date: '2024-01-15', status: 'Completed' },
  { id: 2, program: 'Medical Support', region: 'Hargeisa', amount: '500 units', date: '2024-01-14', status: 'In Progress' },
  { id: 3, program: 'Education Initiative', region: 'Kismayo', amount: '200 books', date: '2024-01-13', status: 'Planned' },
];

const columns = [
  { key: 'program' as const, header: 'Program' },
  { key: 'region' as const, header: 'Region' },
  { key: 'amount' as const, header: 'Amount' },
  { key: 'date' as const, header: 'Date' },
  { key: 'status' as const, header: 'Status' },
];

export default function NgoDistributionsPage() {
  return (
    <div>
      <PageHeader
        title="Distributions"
        description="Track aid distributions for your programs"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <Table data={mockDistributions} columns={columns} />
      </div>
    </div>
  );
}