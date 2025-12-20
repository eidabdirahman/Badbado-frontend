"use client";

import dynamic from "next/dynamic";
import { useTranslation } from "react-i18next";
import StatCard from "../../components/StatCard";
import SectionHeader from "../../components/SectionHeader";
import BarChartComponent from "../../components/BarChartComponent";
import { impactStats } from "../../lib/data";
import { monthlyAidData } from "../../lib/mockData";
import { MapPin, Activity, Users, Package } from "lucide-react";

const MapComponent = dynamic(() => import("../../components/MapComponent"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-96 bg-gray-100 rounded-lg flex items-center justify-center">
      Loading map...
    </div>
  ),
});

export default function Dashboard() {
  const { t } = useTranslation();
  const dashboardStats = [
    ...impactStats,
    {
      title: t("dashboard.activeDistributions"),
      value: "24",
      icon: Package,
      description: t("dashboard.ongoing"),
    },
    {
      title: t("dashboard.coverageAreas"),
      value: "156",
      icon: MapPin,
      description: t("dashboard.villages"),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title={t("dashboard.title")}
          subtitle={t("dashboard.subtitle")}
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
          <div className="bg-white rounded-xl shadow-lg p-6">
            <BarChartComponent
              data={monthlyAidData}
              height="350px"
              title="Monthly Aid Distribution"
              subtitle="Beneficiaries served by program type"
              showLegend={true}
            />
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6">
            <BarChartComponent
              data={monthlyAidData}
              height="350px"
              title="Impact Trends"
              subtitle="Year-over-year growth in aid delivery"
              showLegend={false}
            />
          </div>
        </div>

        {/* Aid Coverage Map */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-12">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Aid Coverage Map
          </h3>
          <MapComponent height="400px" />
          <p className="text-sm text-gray-600 mt-4 text-center">
            Interactive coverage map showing aid distribution across Somaliland
            regions
          </p>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Recent Activity
          </h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <Activity className="h-8 w-8 text-blue-600" />
              <div>
                <p className="font-medium text-gray-900">
                  Food distribution completed in Mogadishu
                </p>
                <p className="text-sm text-gray-500">
                  2 hours ago • 500 beneficiaries
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <Users className="h-8 w-8 text-green-600" />
              <div>
                <p className="font-medium text-gray-900">
                  New beneficiaries registered
                </p>
                <p className="text-sm text-gray-500">
                  4 hours ago • 150 families
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
              <Package className="h-8 w-8 text-purple-600" />
              <div>
                <p className="font-medium text-gray-900">
                  Medical supplies delivered to rural clinic
                </p>
                <p className="text-sm text-gray-500">
                  6 hours ago • Emergency relief
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
