'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/auth';
import { PageHeader } from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import { Table } from '../../components/Table';
import MapComponent from '../../components/MapComponent';
import { Users, Truck, ClipboardList, AlertTriangle, Loader2 } from 'lucide-react';
import { apiService } from '../../lib/api';

interface DashboardStats {
  totalReports: number;
  totalPeopleAffected: number;
  verifiedReports: number;
}

interface RecentReport {
  id: number;
  region: string;
  district?: string;
  village?: string;
  households?: number;
  status: string;
  createdAt: string;
  adminComment?: string;
}

const columns = [
  { key: 'location' as const, header: 'Location' },
  { key: 'households' as const, header: 'Households' },
  { key: 'status' as const, header: 'Status' },
  { key: 'createdAt' as const, header: 'Submitted' },
];

export default function FieldDashboard() {
  const { isAuthenticated, user, role } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [recentReports, setRecentReports] = useState<RecentReport[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }
    loadDashboardData();
  }, [isAuthenticated, router]);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      // Fetch stats - need to implement this API
      // For now, calculate from reports
      const reportsResponse = await apiService.getMyFieldReports();
      if (reportsResponse.success && reportsResponse.data) {
        const reports = reportsResponse.data;
        const totalReports = reports.length;
        const totalPeopleAffected = reports.reduce((sum, r) => sum + (r.households || 0), 0);
        const verifiedReports = reports.filter(r => r.status === 'verified').length;

        setStats({
          totalReports,
          totalPeopleAffected,
          verifiedReports
        });

        // Get recent reports (latest 5)
        setRecentReports(reports.slice(0, 5));
      }
    } catch (error) {
      console.error('Failed to load dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return null;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  const statsCards = stats ? [
    { title: 'Total Reports Submitted', value: stats.totalReports.toString(), icon: ClipboardList },
    { title: 'Total People Affected', value: stats.totalPeopleAffected.toString(), icon: Users },
    { title: 'Verified Reports', value: stats.verifiedReports.toString(), icon: Truck },
  ] : [];

  return (
    <div>
      <PageHeader
        title={`Welcome back, ${user?.name || 'Field Officer'}`}
        description="Overview of your field operations and reports"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-1 gap-8 mb-8">
        {/* Aid Status Map */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Aid Status Map - {user?.assignedRegion || 'Your Region'}</h2>
          <MapComponent height="350px" userRole={role || undefined} assignedRegion={user?.assignedRegion} />
          <p className="text-sm text-gray-600 mt-4 text-center">
            Real-time aid distribution status in your assigned region
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Reports</h2>
        {recentReports.length === 0 ? (
          <p className="text-gray-600 text-center py-8">No reports submitted yet</p>
        ) : (
          <Table
            data={recentReports.map(report => ({
              ...report,
              location: `${report.region}${report.district ? `, ${report.district}` : ''}${report.village ? `, ${report.village}` : ''}`,
              households: report.households || 'Not specified',
              status: (
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  report.status === 'verified' ? 'bg-green-100 text-green-800' :
                  report.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                  report.status === 'rejected' ? 'bg-red-100 text-red-800' :
                  'bg-orange-100 text-orange-800'
                }`}>
                  {report.status}
                </span>
              ),
              createdAt: new Date(report.createdAt).toLocaleDateString()
            }))}
            columns={columns}
          />
        )}
      </div>
    </div>
  );
}