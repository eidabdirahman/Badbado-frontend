'use client';

import { PageHeader } from '../../../components/PageHeader';
import FormInput from '../../../components/FormInput';
import Select from '../../../components/Select';
import Textarea from '../../../components/Textarea';
import { useState } from 'react';
import { saveOfflineData } from '../../../lib/indexedDB';

export default function NewBeneficiaryPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    region: '',
    needs: [] as string[],
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const beneficiaryData = {
      id: `beneficiary_${Date.now()}`,
      type: 'beneficiary' as const,
      data: formData,
      timestamp: Date.now(),
      synced: navigator.onLine,
    };

    try {
      if (!navigator.onLine) {
        // Save offline
        await saveOfflineData(beneficiaryData);
        alert('Beneficiary data saved offline. Will sync when online.');
      } else {
        // Submit normally (mock)
        console.log('Submitting beneficiary:', formData);
        alert('Beneficiary registered successfully!');
      }
    } catch (error) {
      console.error('Failed to save beneficiary:', error);
      alert('Failed to save beneficiary data.');
    }
  };

  const handleNeedChange = (need: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      needs: checked
        ? [...prev.needs, need]
        : prev.needs.filter(n => n !== need)
    }));
  };

  return (
    <div>
      <PageHeader
        title="Add New Beneficiary"
        description="Register a new beneficiary in the system"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormInput
              label="Full Name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter full name"
              required
            />
            <FormInput
              label="Phone Number"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
              placeholder="Enter phone number"
              required
            />
          </div>

          <FormInput
            label="Region"
            value={formData.region}
            onChange={(e) => setFormData(prev => ({ ...prev, region: e.target.value }))}
            placeholder="Enter region"
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-900 mb-2">
              Needs Assessment
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {['Food', 'Medical', 'Shelter', 'Education', 'Water', 'Clothing'].map(need => (
                <label key={need} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.needs.includes(need)}
                    onChange={(e) => handleNeedChange(need, e.target.checked)}
                    className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="ml-2 text-sm text-gray-900">{need}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <button type="button" className="inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 px-4 py-2 text-base border border-gray-300 bg-white text-gray-900 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500">
              Cancel
            </button>
            <button type="submit" className="inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 px-4 py-2 text-base bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
              Register Beneficiary
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}