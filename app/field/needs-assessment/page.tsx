'use client';

import { PageHeader } from '../../components/PageHeader';
import FormInput from '../../components/FormInput';
import Select from '../../components/Select';
import Textarea from '../../components/Textarea';
import { mockBeneficiaries } from '../../lib/data';
import { useState } from 'react';

export default function NeedsAssessmentPage() {
  const [selectedBeneficiary, setSelectedBeneficiary] = useState('');
  const [assessment, setAssessment] = useState({
    foodSecurity: '',
    healthStatus: '',
    shelterCondition: '',
    waterAccess: '',
    priority: 'Medium',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Assessment submitted:', { beneficiary: selectedBeneficiary, assessment });
    alert('Needs assessment completed successfully!');
  };

  return (
    <div>
      <PageHeader
        title="Needs Assessment"
        description="Conduct and manage beneficiary needs assessments"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <Select
            label="Select Beneficiary"
            value={selectedBeneficiary}
            onChange={(e) => setSelectedBeneficiary(e.target.value)}
            required
          >
            <option value="">Choose a beneficiary...</option>
            {mockBeneficiaries.map(beneficiary => (
              <option key={beneficiary.id} value={beneficiary.id}>
                {beneficiary.name} - {beneficiary.region}
              </option>
            ))}
          </Select>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Select
              label="Food Security Level"
              value={assessment.foodSecurity}
              onChange={(e) => setAssessment(prev => ({ ...prev, foodSecurity: e.target.value }))}
            >
              <option value="">Select level...</option>
              <option value="Secure">Secure</option>
              <option value="Moderate">Moderate</option>
              <option value="Critical">Critical</option>
            </Select>

            <Select
              label="Health Status"
              value={assessment.healthStatus}
              onChange={(e) => setAssessment(prev => ({ ...prev, healthStatus: e.target.value }))}
            >
              <option value="">Select status...</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
              <option value="Poor">Poor</option>
              <option value="Critical">Critical</option>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Textarea
              label="Shelter Condition"
              value={assessment.shelterCondition}
              onChange={(e) => setAssessment(prev => ({ ...prev, shelterCondition: e.target.value }))}
              placeholder="Describe current shelter situation"
            />
            <Textarea
              label="Water Access"
              value={assessment.waterAccess}
              onChange={(e) => setAssessment(prev => ({ ...prev, waterAccess: e.target.value }))}
              placeholder="Describe water availability"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Priority Level
            </label>
            <div className="flex space-x-4">
              {['Low', 'Medium', 'High', 'Critical'].map(priority => (
                <label key={priority} className="flex items-center">
                  <input
                    type="radio"
                    name="priority"
                    value={priority}
                    checked={assessment.priority === priority}
                    onChange={(e) => setAssessment(prev => ({ ...prev, priority: e.target.value }))}
                    className="text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">{priority}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <button type="button" className="inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 px-4 py-2 text-base border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
              Save Draft
            </button>
            <button type="submit" className="inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 px-4 py-2 text-base bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
              Complete Assessment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}