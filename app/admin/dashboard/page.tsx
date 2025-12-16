'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/auth';
import { PageHeader } from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import { Table } from '../../components/Table';
import MapComponent from '../../components/MapComponent';
import BarChartComponent from '../../components/BarChartComponent';
import { Users, Building, FileText, DollarSign, UserPlus, Truck, CreditCard, AlertTriangle, Clock } from 'lucide-react';
import { monthlyAidData } from '../../lib/mockData';

const mockStats = [
  { title: 'Total Users', value: 500, icon: Users, trend: { value: 15, isPositive: true } },
  { title: 'Active NGOs', value: 25, icon: Building, trend: { value: 5, isPositive: true } },
  { title: 'Aid Requests', value: 150, icon: FileText, trend: { value: 10, isPositive: false } },
  { title: 'Total Funds', value: '$2.5M', icon: DollarSign, trend: { value: 20, isPositive: true } },
];

const mockRecentActivity = [
  { id: 1, action: 'New NGO Registered', user: 'Red Cross', date: '2024-01-15', status: 'Approved' },
  { id: 2, action: 'Aid Request Submitted', user: 'UNICEF', date: '2024-01-14', status: 'Pending' },
  { id: 3, action: 'Payment Processed', user: 'WHO', date: '2024-01-13', status: 'Completed' },
  { id: 4, action: 'User Role Updated', user: 'Admin', date: '2024-01-12', status: 'Completed' },
  { id: 5, action: 'Report Generated', user: 'Auditor', date: '2024-01-11', status: 'Completed' },
];

const mockLatestActivity = [
  {
    id: 1,
    icon: UserPlus,
    title: 'New NGO Registered',
    description: 'Red Cross International joined the platform',
    time: '2 hours ago',
    type: 'success'
  },
  {
    id: 2,
    icon: Truck,
    title: 'Aid Distributed',
    description: '500 food packages delivered to Mogadishu',
    time: '4 hours ago',
    type: 'info'
  },
  {
    id: 3,
    icon: CreditCard,
    title: 'Payment Processed',
    description: '$25,000 transferred to UNICEF',
    time: '6 hours ago',
    type: 'success'
  },
  {
    id: 4,
    icon: AlertTriangle,
    title: 'Duplicate Detected',
    description: 'Beneficiary record flagged for review',
    time: '8 hours ago',
    type: 'warning'
  },
  {
    id: 5,
    icon: FileText,
    title: 'Report Generated',
    description: 'Monthly aid distribution report completed',
    time: '1 day ago',
    type: 'info'
  }
];

const mockChartData = [
  { name: 'Jan', aid: 1200, region: 'Mogadishu' },
  { name: 'Feb', aid: 1900, region: 'Hargeisa' },
  { name: 'Mar', aid: 800, region: 'Kismayo' },
  { name: 'Apr', aid: 2780, region: 'Mogadishu' },
  { name: 'May', aid: 1890, region: 'Hargeisa' },
  { name: 'Jun', aid: 2390, region: 'Kismayo' },
  { name: 'Jul', aid: 3490, region: 'Mogadishu' },
];

const columns = [
  { key: 'action' as const, header: 'Action' },
  { key: 'user' as const, header: 'User' },
  { key: 'date' as const, header: 'Date' },
  { key: 'status' as const, header: 'Status' },
];

export default function AdminDashboard() {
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
        title="Admin Dashboard"
        description="System-wide overview and management"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {mockStats.map((stat, index) => (
          <StatCard key={index} title={stat.title} value={stat.value} icon={stat.icon} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Latest Activity List */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Latest Activity</h2>
          <div className="space-y-4">
            {mockLatestActivity.map((activity) => {
              const Icon = activity.icon;
              return (
                <div key={activity.id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className={`p-2 rounded-lg ${
                    activity.type === 'success' ? 'bg-green-100 text-green-600' :
                    activity.type === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-blue-100 text-blue-600'
                  }`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                    <p className="text-sm text-gray-600">{activity.description}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Aid Distribution Bar Chart */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <BarChartComponent
            data={monthlyAidData}
            height="320px"
            showLegend={true}
          />
        </div>

        {/* Somaliland Regions Map */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Somaliland Regions</h2>
          <MapComponent height="320px" />
          <p className="text-sm text-gray-600 mt-4 text-center">
            Interactive map showing aid distribution by region
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <Table data={mockRecentActivity} columns={columns} />
      </div>
    </div>
  );
}