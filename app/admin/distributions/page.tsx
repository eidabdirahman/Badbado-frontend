'use client';

import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';

const mockDistributions = [
  { id: 1, beneficiary: 'Ahmed Hassan', type: 'Food Aid', quantity: '50kg', date: '2024-01-15', status: 'Completed' },
  { id: 2, beneficiary: 'Fatima Ali', type: 'Medical Kit', quantity: '1 kit', date: '2024-01-14', status: 'Completed' },
  { id: 3, beneficiary: 'Mohamed Omar', type: 'Water Purification', quantity: '10 tablets', date: '2024-01-13', status: 'Pending' },
];

const columns = [
  { key: 'beneficiary' as const, header: 'Beneficiary' },
  { key: 'type' as const, header: 'Aid Type' },
  { key: 'quantity' as const, header: 'Quantity' },
  { key: 'date' as const, header: 'Date' },
  { key: 'status' as const, header: 'Status' },
];

export default function AdminDistributionsPage() {
  return (
    <div>
      <PageHeader
        title="Distributions Management"
        description="Oversee and manage all aid distributions"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <Table data={mockDistributions} columns={columns} />
      </div>
    </div>
  );
}