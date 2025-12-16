'use client';

import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';

const mockPayments = [
  { id: 1, recipient: 'Red Cross', amount: '$50,000', date: '2024-01-15', status: 'Completed' },
  { id: 2, recipient: 'UNICEF', amount: '$75,000', date: '2024-01-14', status: 'Pending' },
  { id: 3, recipient: 'WHO', amount: '$30,000', date: '2024-01-13', status: 'Completed' },
];

const columns = [
  { key: 'recipient' as const, header: 'Recipient' },
  { key: 'amount' as const, header: 'Amount' },
  { key: 'date' as const, header: 'Date' },
  { key: 'status' as const, header: 'Status' },
];

export default function AdminPaymentsPage() {
  return (
    <div>
      <PageHeader
        title="Payments Management"
        description="Track and process payments to partners"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <Table data={mockPayments} columns={columns} />
      </div>
    </div>
  );
}