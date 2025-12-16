'use client';

import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import Select from '../../components/Select';
import FormInput from '../../components/FormInput';
import { mockDistributions, mockBeneficiaries } from '../../lib/data';
import { useState } from 'react';

const columns = [
  { key: 'beneficiary' as const, header: 'Beneficiary' },
  { key: 'type' as const, header: 'Aid Type' },
  { key: 'quantity' as const, header: 'Quantity' },
  { key: 'date' as const, header: 'Date' },
  { key: 'status' as const, header: 'Status' },
  { key: 'location' as const, header: 'Location' },
];

export default function DistributionPage() {
  const [showNewDistribution, setShowNewDistribution] = useState(false);
  const [newDistribution, setNewDistribution] = useState({
    beneficiaryId: '',
    type: '',
    quantity: '',
    location: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('New distribution:', newDistribution);
    alert('Distribution recorded successfully!');
    setShowNewDistribution(false);
    setNewDistribution({ beneficiaryId: '', type: '', quantity: '', location: '' });
  };

  return (
    <div>
      <PageHeader
        title="Aid Distribution"
        description="Manage and track aid distribution activities"
        actions={
          <button
            onClick={() => setShowNewDistribution(true)}
            className="inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 px-4 py-2 text-base bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            Record New Distribution
          </button>
        }
      />

      {showNewDistribution && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">Record New Distribution</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Select
                label="Beneficiary"
                value={newDistribution.beneficiaryId}
                onChange={(e) => setNewDistribution(prev => ({ ...prev, beneficiaryId: e.target.value }))}
                required
              >
                <option value="">Select Beneficiary</option>
                {mockBeneficiaries.map(b => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </Select>
              <Select
                label="Aid Type"
                value={newDistribution.type}
                onChange={(e) => setNewDistribution(prev => ({ ...prev, type: e.target.value }))}
                required
              >
                <option value="">Aid Type</option>
                <option value="Food Aid">Food Aid</option>
                <option value="Medical Kit">Medical Kit</option>
                <option value="Water Purification">Water Purification</option>
                <option value="Shelter Kit">Shelter Kit</option>
              </Select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormInput
                label="Quantity"
                type="text"
                placeholder="Enter quantity"
                value={newDistribution.quantity}
                onChange={(e) => setNewDistribution(prev => ({ ...prev, quantity: e.target.value }))}
                required
              />
              <FormInput
                label="Location"
                type="text"
                placeholder="Enter location"
                value={newDistribution.location}
                onChange={(e) => setNewDistribution(prev => ({ ...prev, location: e.target.value }))}
                required
              />
            </div>
            <div className="flex justify-end space-x-4">
              <button type="button" onClick={() => setShowNewDistribution(false)} className="inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 px-4 py-2 text-base border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
                Cancel
              </button>
              <button type="submit" className="inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 px-4 py-2 text-base bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                Record Distribution
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <Table data={mockDistributions} columns={columns} />
      </div>
    </div>
  );
}