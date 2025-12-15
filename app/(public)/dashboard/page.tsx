'use client';

import StatCard from '../../components/StatCard';
import ChartPlaceholder from '../../components/ChartPlaceholder';
import SectionHeader from '../../components/SectionHeader';
import { impactStats } from '../../lib/data';
import { MapPin, Activity, Users, Package } from 'lucide-react';

export default function Dashboard() {
  const dashboardStats = [
    ...impactStats,
    {
      title: 'Active Distributions',
      value: '24',
      icon: Package,
      description: 'Ongoing this month',
    },
    {
      title: 'Coverage Areas',
      value: '156',
      icon: MapPin,
      description: 'Villages reached',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Public Dashboard"
          subtitle="Real-time overview of our humanitarian impact"
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {dashboardStats.map((stat, index) => (
            <StatCard
              key={index}
              title={stat.title}
              value={stat.value}
              icon={stat.icon}
              description={stat.description}
            />
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <ChartPlaceholder
            type="bar"
            title="Monthly Aid Distribution"
            description="Beneficiaries served by program type"
          />
          <ChartPlaceholder
            type="line"
            title="Impact Trends"
            description="Year-over-year growth in aid delivery"
          />
        </div>

        {/* Map Placeholder */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-12">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Aid Coverage Map</h3>
          <div className="h-96 bg-gradient-to-br from-green-50 to-blue-50 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
            <div className="text-center">
              <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">Interactive coverage map</p>
              <p className="text-gray-400 text-sm">Showing aid distribution across regions</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <Activity className="h-8 w-8 text-blue-600" />
              <div>
                <p className="font-medium text-gray-900">Food distribution completed in Mogadishu</p>
                <p className="text-sm text-gray-500">2 hours ago • 500 beneficiaries</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <Users className="h-8 w-8 text-green-600" />
              <div>
                <p className="font-medium text-gray-900">New beneficiaries registered</p>
                <p className="text-sm text-gray-500">4 hours ago • 150 families</p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <Package className="h-8 w-8 text-purple-600" />
              <div>
                <p className="font-medium text-gray-900">Medical supplies delivered to rural clinic</p>
                <p className="text-sm text-gray-500">6 hours ago • Emergency relief</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}