'use client';

import { useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import Button from '../../components/Button';
import { Check, X } from 'lucide-react';

const initialAidRequests = [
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
  { key: 'actions' as const, header: 'Actions' },
];

export default function AdminAidRequestsPage() {
  const [aidRequests, setAidRequests] = useState(initialAidRequests);

  const handleApprove = (id: number) => {
    setAidRequests(aidRequests.map(req =>
      req.id === id ? { ...req, status: 'Approved' } : req
    ));
  };

  const handleReject = (id: number) => {
    setAidRequests(aidRequests.map(req =>
      req.id === id ? { ...req, status: 'Rejected' } : req
    ));
  };

  const renderActions = (request: typeof initialAidRequests[0]) => {
    if (request.status !== 'Pending') return null;
    return (
      <div className="flex gap-2">
        <Button
          variant="primary"
          size="sm"
          onClick={() => handleApprove(request.id)}
        >
          <Check className="h-4 w-4" />
        </Button>
        <Button
          variant="secondary"
          size="sm"
          className="bg-red-600 text-white hover:bg-red-700"
          onClick={() => handleReject(request.id)}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    );
  };

  const dataWithActions = aidRequests.map(request => ({
    ...request,
    actions: renderActions(request),
  }));

  return (
    <div>
      <PageHeader
        title="Aid Requests"
        description="Review and approve NGO aid requests"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <Table data={dataWithActions} columns={columns} />
      </div>
    </div>
  );
}