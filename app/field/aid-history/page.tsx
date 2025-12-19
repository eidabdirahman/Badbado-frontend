'use client';

import { useState, useEffect } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import api from '../../lib/api';

interface AidHistory {
  id: number;
  aidRequest: {
    region: string;
    district: string | null;
    village: string | null;
    latitude: number | null;
    longitude: number | null;
    aidType: string;
    quantity: number;
    expectedDeliveryDate: string | null;
  };
  distributor: {
    id: number;
    name: string;
    email: string;
  };
  quantity: number;
  deliveredAt: string;
}

const columns = [
  { key: 'location' as const, header: 'Location' },
  { key: 'aidType' as const, header: 'Aid Type' },
  { key: 'quantity' as const, header: 'Quantity Delivered' },
  { key: 'distributor' as const, header: 'NGO' },
  { key: 'deliveredAt' as const, header: 'Delivery Date' },
];

export default function FieldAidHistoryPage() {
  const [aidHistory, setAidHistory] = useState<AidHistory[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAidHistory();
  }, []);

  const fetchAidHistory = async () => {
    try {
      const response = await api.getAidHistory();
      setAidHistory(response.data || []);
    } catch (error) {
      console.error('Failed to fetch aid history:', error);
    } finally {
      setLoading(false);
    }
  };

  const dataWithFormatted = aidHistory.map(history => ({
    ...history,
    location: `${history.aidRequest.region}${history.aidRequest.district ? `, ${history.aidRequest.district}` : ''}${history.aidRequest.village ? `, ${history.aidRequest.village}` : ''}`,
    aidType: history.aidRequest.aidType,
    quantity: history.quantity,
    distributor: history.distributor.name,
    deliveredAt: new Date(history.deliveredAt).toLocaleDateString(),
  }));

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <PageHeader
        title="Aid Delivery History"
        description="View delivered aid in your operational areas"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Delivered Aid</h3>
          <p className="text-sm text-gray-600">Historical record of aid deliveries by NGOs in your areas.</p>
        </div>

        <Table data={dataWithFormatted} columns={columns} />
      </div>
    </div>
  );
}