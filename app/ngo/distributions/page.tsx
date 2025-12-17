'use client';

import { useState } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import Button from '../../components/Button';
import { Upload, Check, AlertTriangle } from 'lucide-react';

const mockDistributions = [
  { id: 1, needType: 'Food Aid', region: 'Mogadishu', amount: '1000kg', date: '2024-01-15', status: 'Approved', proofUploaded: true },
  { id: 2, needType: 'Medical Supplies', region: 'Hargeisa', amount: '500 units', date: '2024-01-14', status: 'In Progress', proofUploaded: false },
  { id: 3, needType: 'Water Purification', region: 'Kismayo', amount: '2000 tablets', date: '2024-01-13', status: 'Approved', proofUploaded: false },
];

const columns = [
  { key: 'needType' as const, header: 'Aid Type' },
  { key: 'region' as const, header: 'Region' },
  { key: 'amount' as const, header: 'Amount' },
  { key: 'date' as const, header: 'Date' },
  { key: 'status' as const, header: 'Status' },
  { key: 'actions' as const, header: 'Actions' },
];

export default function NgoDistributionsPage() {
  const [distributions, setDistributions] = useState(mockDistributions);
  const [uploadingProof, setUploadingProof] = useState<number | null>(null);
  const [doubleAidWarning, setDoubleAidWarning] = useState<string | null>(null);

  const handleUploadProof = async (distributionId: number) => {
    setUploadingProof(distributionId);

    // Simulate file upload
    // In real app, this would handle actual file upload
    setTimeout(() => {
      setDistributions(prev =>
        prev.map(dist =>
          dist.id === distributionId
            ? { ...dist, proofUploaded: true, status: 'Completed' }
            : dist
        )
      );
      setUploadingProof(null);
      alert('Delivery proof uploaded successfully!');
    }, 2000);
  };

  const handleDeliverAid = (distributionId: number) => {
    const distribution = distributions.find(d => d.id === distributionId);

    // Check for double-aid prevention
    if (distribution?.status === 'Completed') {
      setDoubleAidWarning('This aid has already been delivered. Multiple deliveries for the same need are not allowed.');
      return;
    }

    // Simulate delivery process
    setDistributions(prev =>
      prev.map(dist =>
        dist.id === distributionId
          ? { ...dist, status: 'In Progress' }
          : dist
      )
    );
  };

  const renderActions = (distribution: typeof mockDistributions[0]) => {
    if (distribution.status === 'Completed' && distribution.proofUploaded) {
      return (
        <div className="flex items-center text-green-600">
          <Check className="h-4 w-4 mr-1" />
          <span className="text-sm">Completed</span>
        </div>
      );
    }

    if (distribution.status === 'Approved') {
      return (
        <Button
          variant="primary"
          size="sm"
          onClick={() => handleDeliverAid(distribution.id)}
        >
          Start Delivery
        </Button>
      );
    }

    if (distribution.status === 'In Progress' && !distribution.proofUploaded) {
      return (
        <Button
          variant="secondary"
          size="sm"
          onClick={() => handleUploadProof(distribution.id)}
          disabled={uploadingProof === distribution.id}
        >
          {uploadingProof === distribution.id ? (
            'Uploading...'
          ) : (
            <>
              <Upload className="h-4 w-4 mr-1" />
              Upload Proof
            </>
          )}
        </Button>
      );
    }

    return null;
  };

  const dataWithActions = distributions.map(distribution => ({
    ...distribution,
    actions: renderActions(distribution),
  }));

  return (
    <div>
      <PageHeader
        title="Distributions"
        description="Deliver aid and upload delivery proof"
      />

      {doubleAidWarning && (
        <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center">
            <AlertTriangle className="h-5 w-5 text-red-600 mr-2" />
            <div>
              <h3 className="text-sm font-medium text-red-800">Double-Aid Prevention Warning</h3>
              <p className="text-sm text-red-700 mt-1">{doubleAidWarning}</p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Approved Distributions</h3>
          <p className="text-sm text-gray-600">Aid requests that have been approved for delivery by administrators.</p>
        </div>

        <Table data={dataWithActions} columns={columns} />
      </div>
    </div>
  );
}