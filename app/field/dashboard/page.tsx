import { PageHeader } from '../../components/PageHeader';
import { StatCard } from '../../components/StatCard';
import { Table } from '../../components/Table';
import { Users, Truck, ClipboardList, AlertTriangle } from 'lucide-react';

const mockStats = [
  { title: 'Total Beneficiaries', value: 1250, icon: Users, trend: { value: 12, isPositive: true } },
  { title: 'Distributions This Month', value: 89, icon: Truck, trend: { value: 8, isPositive: true } },
  { title: 'Pending Assessments', value: 23, icon: ClipboardList, trend: { value: 5, isPositive: false } },
  { title: 'Critical Cases', value: 7, icon: AlertTriangle, trend: { value: 2, isPositive: false } },
];

const mockRecentActivity = [
  { id: 1, beneficiary: 'Ahmed Hassan', action: 'New Registration', date: '2024-01-15', status: 'Completed' },
  { id: 2, beneficiary: 'Fatima Ali', action: 'Aid Distribution', date: '2024-01-14', status: 'Completed' },
  { id: 3, beneficiary: 'Mohamed Omar', action: 'Needs Assessment', date: '2024-01-13', status: 'In Progress' },
  { id: 4, beneficiary: 'Amina Yusuf', action: 'Medical Aid', date: '2024-01-12', status: 'Completed' },
  { id: 5, beneficiary: 'Hassan Ibrahim', action: 'Food Distribution', date: '2024-01-11', status: 'Completed' },
];

const columns = [
  { key: 'beneficiary' as const, header: 'Beneficiary' },
  { key: 'action' as const, header: 'Action' },
  { key: 'date' as const, header: 'Date' },
  { key: 'status' as const, header: 'Status' },
];

export default function FieldDashboard() {
  return (
    <div>
      <PageHeader
        title="Field Officer Dashboard"
        description="Overview of field operations and beneficiary management"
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