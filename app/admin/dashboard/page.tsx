import { PageHeader } from '../../components/PageHeader';
import { StatCard } from '../../components/StatCard';
import { Table } from '../../components/Table';
import { Users, Building, FileText, DollarSign } from 'lucide-react';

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

const columns = [
  { key: 'action' as const, header: 'Action' },
  { key: 'user' as const, header: 'User' },
  { key: 'date' as const, header: 'Date' },
  { key: 'status' as const, header: 'Status' },
];

export default function AdminDashboard() {
  return (
    <div>
      <PageHeader
        title="Admin Dashboard"
        description="System-wide overview and management"
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {mockStats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <Table data={mockRecentActivity} columns={columns} />
      </div>
    </div>
  );
}