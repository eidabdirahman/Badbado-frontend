'use client';

import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import Badge from '../../components/Badge';
import { Eye } from 'lucide-react';

const mockAidHistory = [
  {
    id: 1,
    aidType: 'Food Aid',
    ngo: 'Red Cross',
    location: 'Mogadishu Central',
    quantity: '500kg',
    date: '2024-01-15',
    status: 'Completed',
    proofUploaded: true,
  },
  {
    id: 2,
    aidType: 'Medical Supplies',
    ngo: 'UNICEF',
    location: 'Hargeisa Hospital',
    quantity: '200 units',
    date: '2024-01-14',
    status: 'Completed',
    proofUploaded: true,
  },
  {
    id: 3,
    aidType: 'Water Purification',
    ngo: 'WHO',
    location: 'Kismayo Rural',
    quantity: '1000 tablets',
    date: '2024-01-13',
    status: 'Completed',
    proofUploaded: false,
  },
  {
    id: 4,
    aidType: 'Education Materials',
    ngo: 'Save the Children',
    location: 'Baidoa School',
    quantity: '300 books',
    date: '2024-01-12',
    status: 'In Progress',
    proofUploaded: false,
  },
];

const columns = [
  { key: 'aidType' as const, header: 'Aid Type' },
  { key: 'ngo' as const, header: 'NGO' },
  { key: 'location' as const, header: 'Location' },
  { key: 'quantity' as const, header: 'Quantity' },
  { key: 'date' as const, header: 'Date' },
  { key: 'status' as const, header: 'Status' },
  { key: 'proof' as const, header: 'Proof' },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Completed': return 'bg-green-100 text-green-800';
    case 'In Progress': return 'bg-blue-100 text-blue-800';
    case 'Pending': return 'bg-yellow-100 text-yellow-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export default function AuditHistoryPage() {
  const dataWithActions = mockAidHistory.map(history => ({
    ...history,
    status: (
      <Badge className={getStatusColor(history.status)}>
        {history.status}
      </Badge>
    ),
    proof: history.proofUploaded ? (
      <button className="text-blue-600 hover:text-blue-800 flex items-center">
        <Eye className="h-4 w-4 mr-1" />
        View Proof
      </button>
    ) : (
      <span className="text-gray-500">Not uploaded</span>
    ),
  }));

  return (
    <div>
      <PageHeader
        title="Aid Delivery History"
        description="Review all aid deliveries and proof of distribution"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Aid Delivery Records</h3>
          <p className="text-sm text-gray-600">Complete history of aid distributions with delivery proof verification</p>
        </div>

        <Table data={dataWithActions} columns={columns} />

        <div className="mt-8 space-y-4">
          <h4 className="text-md font-medium text-gray-900">Delivery Details</h4>
          {mockAidHistory.map(history => (
            <div key={history.id} className="border border-gray-200 rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <span className="font-medium text-gray-700">Aid Type:</span> {history.aidType}
                </div>
                <div>
                  <span className="font-medium text-gray-700">NGO:</span> {history.ngo}
                </div>
                <div>
                  <span className="font-medium text-gray-700">Location:</span> {history.location}
                </div>
                <div>
                  <span className="font-medium text-gray-700">Quantity:</span> {history.quantity}
                </div>
                <div>
                  <span className="font-medium text-gray-700">Date:</span> {history.date}
                </div>
                <div>
                  <span className="font-medium text-gray-700">Proof Status:</span>
                  <span className={`ml-2 px-2 py-1 text-xs rounded-full ${
                    history.proofUploaded
                      ? 'bg-green-100 text-green-800'
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {history.proofUploaded ? 'Uploaded' : 'Missing'}
                  </span>
                </div>
              </div>
              {history.proofUploaded && (
                <div className="border-t pt-3">
                  <div className="mb-2">
                    <span className="font-medium text-gray-700">Delivery Proof:</span>
                  </div>
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <p className="text-sm text-gray-600 mb-2">Proof of delivery documentation</p>
                    <button className="text-blue-600 hover:text-blue-800 text-sm underline">
                      View delivery photo/document
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}