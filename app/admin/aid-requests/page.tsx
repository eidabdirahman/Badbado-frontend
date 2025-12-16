'use client';

import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';

const mockAidRequests = [
  { id: 1, requester: 'Red Cross', type: 'Emergency Food Aid', quantity: '1000kg', date: '2024-01-15', status: 'Approved' },
  { id: 2, requester: 'UNICEF', type: 'Medical Supplies', quantity: '500 units', date: '2024-01-14', status: 'Pending' },
  { id: 3, requester: 'WHO', type: 'Water Purification', quantity: '2000 tablets', date: '2024-01-13', status: 'Approved' },
];

const columns = [
  { key: 'requester' as const, header: 'Requester' },
  { key: 'type' as const, header: 'Aid Type' },
  { key: 'quantity' as const, header: 'Quantity' },
  { key: 'date' as const, header: 'Date' },
  { key: 'status' as const, header: 'Status' },
];

export default function AdminAidRequestsPage() {
  return (
    <div>
      <PageHeader
        title="Aid Requests"
        description="Manage incoming aid requests from partners"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <Table data={mockAidRequests} columns={columns} />
      </div>
    </div>
  );
}