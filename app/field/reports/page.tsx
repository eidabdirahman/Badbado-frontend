'use client';

import { useState, useEffect } from 'react';
import { PageHeader } from '../../components/PageHeader';
import FormInput from '../../components/FormInput';
import Select from '../../components/Select';
import Textarea from '../../components/Textarea';
import Button from '../../components/Button';
import { saveOfflineData, getOfflineData } from '../../lib/indexedDB';

interface Report {
  id: string;
  location: string;
  date: string;
  foodSecurity: string;
  healthStatus: string;
  shelterCondition: string;
  waterAccess: string;
  priority: string;
  status: 'pending' | 'verified' | 'rejected';
  adminFeedback?: string;
  timestamp: number;
  synced: boolean;
}

export default function FieldReportsPage() {
  const [activeTab, setActiveTab] = useState<'create' | 'view'>('create');
  const [reports, setReports] = useState<Report[]>([]);
  const [report, setReport] = useState({
    location: '',
    date: new Date().toISOString().split('T')[0],
    foodSecurity: '',
    healthStatus: '',
    shelterCondition: '',
    waterAccess: '',
    priority: 'Medium',
  });

  const loadReports = async () => {
    const data = await getOfflineData();
    const reportData = data.filter(item => item.type === 'report').map(item => item.data as Report);
    setReports(reportData);
  };

  useEffect(() => {
    loadReports();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newReport: Report = {
      id: crypto.randomUUID(),
      ...report,
      status: 'pending',
      timestamp: Date.now(),
      synced: navigator.onLine,
    };

    try {
      await saveOfflineData({
        id: newReport.id,
        type: 'report',
        data: newReport,
        timestamp: newReport.timestamp,
        synced: newReport.synced,
      });

      setReports(prev => [...prev, newReport]);
      setReport({
        location: '',
        date: new Date().toISOString().split('T')[0],
        foodSecurity: '',
        healthStatus: '',
        shelterCondition: '',
        waterAccess: '',
        priority: 'Medium',
      });

      alert('Report submitted successfully!');
    } catch (error) {
      console.error('Failed to save report:', error);
      alert('Failed to save report. Please try again.');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'verified': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div>
      <PageHeader
        title="Field Reports"
        description="Collect needs data and manage your field reports"
      />

      <div className="bg-white rounded-lg shadow-md">
        <div className="border-b border-gray-200">
          <nav className="flex">
            <button
              onClick={() => setActiveTab('create')}
              className={`px-6 py-3 text-sm font-medium border-b-2 ${
                activeTab === 'create'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Create Report
            </button>
            <button
              onClick={() => setActiveTab('view')}
              className={`px-6 py-3 text-sm font-medium border-b-2 ${
                activeTab === 'view'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              My Reports
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'create' && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput
                  label="Location"
                  type="text"
                  value={report.location}
                  onChange={(e) => setReport(prev => ({ ...prev, location: e.target.value }))}
                  placeholder="Enter location"
                  required
                />
                <FormInput
                  label="Date"
                  type="date"
                  value={report.date}
                  onChange={(e) => setReport(prev => ({ ...prev, date: e.target.value }))}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select
                  label="Food Security Level"
                  value={report.foodSecurity}
                  onChange={(e) => setReport(prev => ({ ...prev, foodSecurity: e.target.value }))}
                >
                  <option value="">Select level...</option>
                  <option value="Secure">Secure</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Critical">Critical</option>
                </Select>

                <Select
                  label="Health Status"
                  value={report.healthStatus}
                  onChange={(e) => setReport(prev => ({ ...prev, healthStatus: e.target.value }))}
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
                  value={report.shelterCondition}
                  onChange={(e) => setReport(prev => ({ ...prev, shelterCondition: e.target.value }))}
                  placeholder="Describe current shelter situation"
                />
                <Textarea
                  label="Water Access"
                  value={report.waterAccess}
                  onChange={(e) => setReport(prev => ({ ...prev, waterAccess: e.target.value }))}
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
                        checked={report.priority === priority}
                        onChange={(e) => setReport(prev => ({ ...prev, priority: e.target.value }))}
                        className="text-blue-600 focus:ring-blue-500"
                      />
                      <span className="ml-2 text-sm text-gray-700">{priority}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-end space-x-4">
                <Button type="button" variant="secondary" onClick={() => setReport({
                  location: '',
                  date: new Date().toISOString().split('T')[0],
                  foodSecurity: '',
                  healthStatus: '',
                  shelterCondition: '',
                  waterAccess: '',
                  priority: 'Medium',
                })}>
                  Clear
                </Button>
                <Button type="submit">
                  Submit Report
                </Button>
              </div>
            </form>
          )}

          {activeTab === 'view' && (
            <div className="space-y-4">
              {reports.length === 0 ? (
                <p className="text-gray-600 text-center py-8">No reports submitted yet.</p>
              ) : (
                reports.map((r) => (
                  <div key={r.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-medium text-gray-900">{r.location}</h3>
                        <p className="text-sm text-gray-600">{new Date(r.date).toLocaleDateString()}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(r.status)}`}>
                        {r.status}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>Food Security: {r.foodSecurity || 'Not specified'}</div>
                      <div>Health: {r.healthStatus || 'Not specified'}</div>
                      <div>Priority: {r.priority}</div>
                      <div>Synced: {r.synced ? 'Yes' : 'No'}</div>
                    </div>
                    {r.adminFeedback && (
                      <div className="mt-2 p-2 bg-gray-50 rounded text-sm">
                        <strong>Admin Feedback:</strong> {r.adminFeedback}
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}