'use client';

import { PageHeader } from '../../components/PageHeader';
import MapComponent from '../../components/MapComponent';
import BarChartComponent from '../../components/BarChartComponent';
import { monthlyAidData, aidByRegionData } from '../../lib/mockData';

export default function AdminReportsPage() {
  return (
    <div>
      <PageHeader
        title="Reports & Analytics"
        description="Comprehensive reports and geographical analysis"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Aid Distribution Map */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Aid Distribution Map</h2>
          <MapComponent height="400px" />
          <p className="text-sm text-gray-600 mt-4 text-center">
            Regional aid distribution across Somaliland
          </p>
        </div>

        {/* Monthly Aid Trends */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <BarChartComponent
            data={monthlyAidData}
            height="400px"
            title="Monthly Aid Trends"
            subtitle="Aid distribution trends by region over time"
            showLegend={true}
          />
        </div>
      </div>

      {/* Regional Summary */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Regional Aid Summary</h2>
        <BarChartComponent
          data={aidByRegionData}
          height="300px"
          title="Total Aid by Region"
          subtitle="Cumulative aid distributed across all regions"
          showLegend={false}
        />
      </div>
    </div>
  );
}