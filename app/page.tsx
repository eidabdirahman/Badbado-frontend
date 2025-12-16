'use client';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PWAInstall from './components/PWAInstall';
import OfflineStatus from './components/OfflineStatus';
import HeroSection from './components/HeroSection';
import StatCard from './components/StatCard';
import ProgramCard from './components/ProgramCard';
import SectionHeader from './components/SectionHeader';
import { impactStats, programs } from './lib/data';

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <OfflineStatus />
      <main className="flex-1">
        <HeroSection />

      {/* Impact Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Impact"
            subtitle="Making a difference in communities across Somalia"
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactStats.map((stat, index) => (
              <StatCard
                key={index}
                title={stat.title}
                value={stat.value}
                icon={stat.icon}
                description={stat.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Programs */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Our Programs"
            subtitle="Comprehensive aid programs designed to address community needs"
            centered
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.slice(0, 6).map((program) => (
              <ProgramCard
                key={program.id}
                title={program.title}
                description={program.description}
                icon={program.icon}
                category={program.category}
                beneficiaries={program.beneficiaries}
                link={program.link}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            title="Trusted Partners"
            subtitle="Working with leading humanitarian organizations"
            centered
          />
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {/* Placeholder for partner logos */}
            <div className="bg-gray-100 h-16 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 text-sm">UNICEF</span>
            </div>
            <div className="bg-gray-100 h-16 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 text-sm">WFP</span>
            </div>
            <div className="bg-gray-100 h-16 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 text-sm">Red Cross</span>
            </div>
            <div className="bg-gray-100 h-16 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 text-sm">WHO</span>
            </div>
            <div className="bg-gray-100 h-16 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 text-sm">Save Children</span>
            </div>
            <div className="bg-gray-100 h-16 rounded-lg flex items-center justify-center">
              <span className="text-gray-500 text-sm">CARE</span>
            </div>
          </div>
        </div>
      </section>
      </main>
      <Footer />
      <PWAInstall />
    </div>
  );
}