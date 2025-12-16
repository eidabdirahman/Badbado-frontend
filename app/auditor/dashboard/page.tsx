'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/auth';
import { PageHeader } from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import { Table } from '../../components/Table';
import { FileText, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import { mockAuditLogs } from '../../lib/data';

const mockStats = [
  { title: 'Total Audits', value: 245, icon: FileText, trend: { value: 15, isPositive: true } },
  { title: 'Issues Found', value: 12, icon: AlertTriangle, trend: { value: 8, isPositive: false } },
  { title: 'Resolved', value: 89, icon: CheckCircle, trend: { value: 22, isPositive: true } },
  { title: 'Pending Reviews', value: 23, icon: Clock, trend: { value: 5, isPositive: false } },
];

const columns = [
  { key: 'action' as const, header: 'Action' },
  { key: 'user' as const, header: 'User' },
  { key: 'timestamp' as const, header: 'Timestamp' },
  { key: 'details' as const, header: 'Details' },
];

export default function AuditorDashboard() {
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
        title="Auditor Dashboard"
        description="Monitor system activities and audit trails"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {mockStats.map((stat, index) => (
          <StatCard key={index} title={stat.title} value={stat.value} icon={stat.icon} />
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Audit Logs</h2>
        <Table data={mockAuditLogs} columns={columns} />
      </div>
    </div>
  );
}