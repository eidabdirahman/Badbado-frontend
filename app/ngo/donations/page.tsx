'use client';

import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';

const mockDonations = [
  { id: 1, donor: 'Anonymous', amount: '$10,000', date: '2024-01-15', purpose: 'General Aid' },
  { id: 2, donor: 'Corporate Donor', amount: '$25,000', date: '2024-01-14', purpose: 'Food Program' },
  { id: 3, donor: 'Individual', amount: '$500', date: '2024-01-13', purpose: 'Medical Support' },
];

const columns = [
  { key: 'donor' as const, header: 'Donor' },
  { key: 'amount' as const, header: 'Amount' },
  { key: 'date' as const, header: 'Date' },
  { key: 'purpose' as const, header: 'Purpose' },
];

export default function NgoDonationsPage() {
  return (
    <div>
      <PageHeader
        title="Donations"
        description="Track and manage donations"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <Table data={mockDonations} columns={columns} />
      </div>
    </div>
  );
}