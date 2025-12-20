"use client";

import dynamic from "next/dynamic";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PWAInstall from "./components/PWAInstall";
import OfflineStatus from "./components/OfflineStatus";
import StatCard from "./components/StatCard";
import SectionHeader from "./components/SectionHeader";
import {
  publicImpactStats,
  aidInitiatives,
  knowledgeArticles,
} from "./lib/data";
import { Droplets, Waves, Heart, Shield, BookOpen, Wheat } from "lucide-react";
import KnowledgeCard from "./components/KnowledgeCard";

// Dynamically import MapComponent to avoid SSR issues with Leaflet
const MapComponent = dynamic(() => import("./components/MapComponent"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-[600px] bg-gray-100 rounded-lg flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
        <p className="text-gray-600">Loading map...</p>
      </div>
    </div>
  ),
});

const iconMap = {
  Droplets,
  Waves,
  Heart,
  Shield,
};

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <OfflineStatus />
      <main className="flex-1">
        {/* Public Aid Status Map */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Current Aid Situation in Somaliland"
              subtitle="Real-time overview of humanitarian needs and aid distribution across regions"
              centered
            />
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <MapComponent height="600px" isPublic={true} />
            </div>

            {/* Status Legend */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
                Humanitarian Status Legend
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 justify-items-center">
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 rounded-full bg-red-500"></div>
                  <span className="text-sm font-medium text-gray-700">
                    Needs Help
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 rounded-full bg-orange-500"></div>
                  <span className="text-sm font-medium text-gray-700">
                    Partially Aided
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 rounded-full bg-yellow-500"></div>
                  <span className="text-sm font-medium text-gray-700">
                    Aid In Progress
                  </span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-5 h-5 rounded-full bg-green-500"></div>
                  <span className="text-sm font-medium text-gray-700">
                    Normal
                  </span>
                </div>
              </div>
              <p className="text-xs text-gray-500 text-center mt-4">
                Demonstration data for humanitarian situation awareness
              </p>
            </div>
          </div>
        </section>

        {/* Caawinta Dadka Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Caawinta Dadka"
              subtitle="Our ongoing humanitarian initiatives supporting communities in Somaliland"
              centered
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {aidInitiatives.map((initiative) => {
                const IconComponent =
                  iconMap[initiative.icon as keyof typeof iconMap] || Heart;
                return (
                  <div
                    key={initiative.id}
                    className="bg-gray-50 rounded-lg p-6 text-center"
                  >
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-100 rounded-full mb-4">
                      <IconComponent className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {initiative.title}
                    </h3>
                    <p className="text-gray-600 text-sm">
                      {initiative.description}
                    </p>
                    <div className="mt-4">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        {initiative.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Our Impact */}
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Our Impact"
              subtitle="Sample data for demonstration - Real metrics will be displayed once the system is fully operational"
              centered
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {publicImpactStats.map((stat, index) => (
                <StatCard
                  key={index}
                  title={stat.title}
                  value={stat.value}
                  icon={stat.icon}
                  description={stat.description}
                />
              ))}
            </div>
            <div className="text-center mt-8">
              <p className="text-sm text-gray-500 italic">
                Sample data for demonstration
              </p>
            </div>
          </div>
        </section>

        {/* Articles Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Articles"
              subtitle="Educational resources about humanitarian aid, drought resilience, and community development"
              centered
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {knowledgeArticles.slice(0, 4).map((article) => (
                <KnowledgeCard
                  key={article.id}
                  title={article.title}
                  excerpt={article.excerpt}
                  category={article.category}
                  author={article.author}
                  date={article.date}
                  readTime={article.readTime}
                  icon={article.icon}
                  slug={article.slug}
                  featured={false}
                />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <PWAInstall />
    </div>
  );
}
