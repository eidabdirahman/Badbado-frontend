'use client';

import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import { Eye, FileText, Truck, AlertTriangle } from 'lucide-react';

const mockStats = [
  {
    title: 'Field Reports Reviewed',
    value: '247',
    icon: FileText,
  },
  {
    title: 'Total Aid Delivered',
    value: '1,543',
    icon: Truck,
  },
  {
    title: 'Double-Aid Blocks',
    value: '12',
    icon: AlertTriangle,
  },
  {
    title: 'Active Alerts',
    value: '3',
    icon: Eye,
  },
];

const mockRecentAlerts = [
  { id: 1, type: 'Double Aid Attempt', location: 'Mogadishu', description: 'Same beneficiary received aid twice within 30 days', date: '2024-01-15', severity: 'High' },
  { id: 2, type: 'Time Window Violation', location: 'Hargeisa', description: 'Aid delivered outside approved time window', date: '2024-01-14', severity: 'Medium' },
  { id: 3, type: 'Proof Missing', location: 'Kismayo', description: 'Delivery proof not uploaded for completed distribution', date: '2024-01-13', severity: 'Low' },
];

const alertColumns = [
  { key: 'type' as const, header: 'Alert Type' },
  { key: 'location' as const, header: 'Location' },
  { key: 'description' as const, header: 'Description' },
  { key: 'date' as const, header: 'Date' },
  { key: 'severity' as const, header: 'Severity' },
];

export default function AuditDashboard() {
  return (
    <div>
      <PageHeader
        title="Audit Dashboard"
        description="Monitor aid transparency and detect issues"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {mockStats.map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className="bg-blue-50 p-3 rounded-lg">
                <stat.icon className="h-8 w-8 text-blue-600" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Alerts</h3>
        <p className="text-sm text-gray-600 mb-6">Latest transparency and compliance alerts</p>
        <Table data={mockRecentAlerts} columns={alertColumns} />
      </div>
    </div>
  );
}