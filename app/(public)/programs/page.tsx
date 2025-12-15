'use client';

import { useState } from 'react';
import ProgramCard from '../../components/ProgramCard';
import SectionHeader from '../../components/SectionHeader';
import Badge from '../../components/Badge';
import { programs } from '../../lib/data';

export default function ProgramsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(programs.map(p => p.category)))];

  const filteredPrograms = selectedCategory === 'All'
    ? programs
    : programs.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          title="Our Programs"
          subtitle="Comprehensive aid programs designed to address community needs across Somalia"
        />

        {/* Category Filters */}
        <div className="flex flex-wrap gap-3 mb-12 justify-center">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {filteredPrograms.map((program) => (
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

        {/* Program Statistics */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Program Impact Overview</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">
                {programs.reduce((sum, p) => sum + (p.beneficiaries || 0), 0).toLocaleString()}
              </div>
              <div className="text-gray-600">Total Beneficiaries</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">
                {programs.length}
              </div>
              <div className="text-gray-600">Active Programs</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">
                {categories.length - 1}
              </div>
              <div className="text-gray-600">Program Categories</div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 text-white">
            <h3 className="text-2xl font-bold mb-4">Need Assistance?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              If you or your community needs humanitarian aid, our team is here to help.
              Register for assistance or contact us to learn more about our programs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/register"
                className="bg-white text-blue-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200"
              >
                Apply for Aid
              </a>
              <a
                href="/contact"
                className="border border-white text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-800 transition-colors duration-200"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}