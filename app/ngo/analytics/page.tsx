'use client';

import { PageHeader } from '../../components/PageHeader';
import StatCard from '../../components/StatCard';
import { Plus, Truck, Users, TrendingUp } from 'lucide-react';

const mockStats = [
  {
    title: 'Aid Requests Submitted',
    value: '12',
    icon: Plus,
  },
  {
    title: 'Distributions Completed',
    value: '8',
    icon: Truck,
  },
  {
    title: 'People Reached',
    value: '2,450',
    icon: Users,
  },
  {
    title: 'Success Rate',
    value: '92%',
    icon: TrendingUp,
  },
];

export default function NgoAnalyticsPage() {
  return (
    <div>
      <PageHeader
        title="Analytics"
        description="Overview of your aid delivery performance"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {mockStats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between py-2 border-b border-gray-200">
            <div>
              <p className="font-medium text-gray-900">Food Aid Delivered to Mogadishu</p>
              <p className="text-sm text-gray-600">500kg distributed successfully</p>
            </div>
            <span className="text-sm text-gray-500">2 days ago</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-gray-200">
            <div>
              <p className="font-medium text-gray-900">Medical Supplies Request Approved</p>
              <p className="text-sm text-gray-600">200 units ready for delivery</p>
            </div>
            <span className="text-sm text-gray-500">1 week ago</span>
          </div>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="font-medium text-gray-900">Water Purification Aid Completed</p>
              <p className="text-sm text-gray-600">1000 tablets delivered to Kismayo</p>
            </div>
            <span className="text-sm text-gray-500">2 weeks ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}