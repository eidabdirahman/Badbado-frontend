'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/auth';
import { PageHeader } from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import { Table } from '../../components/Table';
import MapComponent from '../../components/MapComponent';
import BarChartComponent from '../../components/BarChartComponent';
import { Users, Building, FileText, DollarSign, UserPlus, Truck, CreditCard, AlertTriangle, Clock, Loader2 } from 'lucide-react';
import { apiService } from '../../lib/api';

interface AuditReport {
  totalUsers: number;
  totalFieldReports: number;
  totalAidRequests: number;
  totalDistributions: number;
  recentActivity: Array<{
    id: number;
    action: string;
    user: {
      name: string;
      email: string;
      role: string;
    };
    createdAt: string;
  }>;
}

export default function AdminDashboard() {
  const { isAuthenticated, role } = useAuth();
  const router = useRouter();
  const [reportData, setReportData] = useState<AuditReport | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    if (role !== 'admin') {
      router.push('/unauthorized');
      return;
    }

    fetchReportData();
  }, [isAuthenticated, role, router]);

  const fetchReportData = async () => {
    try {
      setLoading(true);
      const response = await apiService.getAuditReports();
      if (response.success) {
        setReportData(response.data);
      } else {
        setError(response.message || 'Failed to load report data');
      }
    } catch (err) {
      setError('Failed to load report data');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated || role !== 'admin') {
    return null;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Dashboard</h2>
          <p className="text-gray-600">{error}</p>
        </div>
      </div>
    );
  }

  const stats = [
    { title: 'Total Users', value: reportData?.totalUsers || 0, icon: Users, trend: { value: 0, isPositive: true } },
    { title: 'Field Reports', value: reportData?.totalFieldReports || 0, icon: FileText, trend: { value: 0, isPositive: true } },
    { title: 'Aid Requests', value: reportData?.totalAidRequests || 0, icon: Building, trend: { value: 0, isPositive: true } },
    { title: 'Distributions', value: reportData?.totalDistributions || 0, icon: Truck, trend: { value: 0, isPositive: true } },
  ];

  const recentActivity = reportData?.recentActivity?.map(activity => ({
    id: activity.id,
    action: activity.action,
    user: activity.user.name,
    date: new Date(activity.createdAt).toLocaleDateString(),
    status: 'Completed'
  })) || [];

  const latestActivity = reportData?.recentActivity?.slice(0, 5).map((activity, index) => {
    const icons = [UserPlus, Truck, CreditCard, AlertTriangle, FileText];
    const types = ['success', 'info', 'success', 'warning', 'info'];
    const Icon = icons[index % icons.length];

    return {
      id: activity.id,
      icon: Icon,
      title: activity.action,
      description: `By ${activity.user.name}`,
      time: new Date(activity.createdAt).toLocaleString(),
      type: types[index % types.length]
    };
  }) || [];

  const columns = [
    { key: 'action' as const, header: 'Action' },
    { key: 'user' as const, header: 'User' },
    { key: 'date' as const, header: 'Date' },
    { key: 'status' as const, header: 'Status' },
  ];

  return (
    <div>
      <PageHeader
        title="Admin Dashboard"
        description="System-wide overview and management"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <StatCard key={index} title={stat.title} value={stat.value} icon={stat.icon} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Latest Activity List */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Latest Activity</h2>
          <div className="space-y-4">
            {latestActivity.map((activity) => {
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

        {/* Aid Distribution Bar Chart - Placeholder for now */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Aid Distribution Trends</h2>
          <div className="flex items-center justify-center h-64">
            <p className="text-gray-500">Chart data will be available once distributions are made</p>
          </div>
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
        <Table data={recentActivity} columns={columns} />
      </div>
    </div>
  );
}