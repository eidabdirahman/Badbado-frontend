'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/auth';
import { PageHeader } from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import { Table } from '../../components/Table';
import MapComponent from '../../components/MapComponent';
import BarChartComponent from '../../components/BarChartComponent';
import { Heart, DollarSign, Truck, TrendingUp } from 'lucide-react';
import { mockDonations } from '../../lib/data';
import { ngoAidData, monthlyAidData } from '../../lib/mockData';

const mockStats = [
  { title: 'Total Donations', value: '$180K', icon: DollarSign, trend: { value: 25, isPositive: true } },
  { title: 'Programs Supported', value: 8, icon: Heart, trend: { value: 12, isPositive: true } },
  { title: 'Aid Distributed', value: 1250, icon: Truck, trend: { value: 18, isPositive: true } },
  { title: 'Impact Score', value: '95%', icon: TrendingUp, trend: { value: 5, isPositive: true } },
];

const columns = [
  { key: 'donor' as const, header: 'Donor' },
  { key: 'amount' as const, header: 'Amount' },
  { key: 'type' as const, header: 'Type' },
  { key: 'date' as const, header: 'Date' },
  { key: 'purpose' as const, header: 'Purpose' },
];

export default function NgoDashboard() {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div>
      <PageHeader
        title="NGO Dashboard"
        description="Monitor your aid contributions and program impact"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {mockStats.map((stat, index) => (
          <StatCard key={index} title={stat.title} value={stat.value} icon={stat.icon} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* NGO Aid Distribution Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <BarChartComponent
            data={monthlyAidData}
            height="350px"
            title="NGO Aid Distribution"
            subtitle="Monthly aid funded by this NGO across regions"
            showLegend={true}
          />
        </div>

        {/* Regions Covered Map */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Regions Covered</h2>
          <MapComponent
            height="350px"
            highlightedRegions={['maroodi-jeex', 'togdheer', 'awdal']}
          />
          <p className="text-sm text-gray-600 mt-4 text-center">
            Regions where this NGO provides aid services
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Donations</h2>
        <Table data={mockDonations} columns={columns} />
      </div>
    </div>
  );
}