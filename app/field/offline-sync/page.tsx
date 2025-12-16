'use client';

import { PageHeader } from '../../components/PageHeader';
import { Wifi, WifiOff, CheckCircle, AlertCircle } from 'lucide-react';
import { useState } from 'react';

export default function OfflineSyncPage() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'success' | 'error'>('idle');

  const mockOfflineData = [
    { type: 'Beneficiary Registration', count: 3, status: 'pending' },
    { type: 'Needs Assessments', count: 5, status: 'pending' },
    { type: 'Aid Distributions', count: 2, status: 'pending' },
  ];

  const handleSync = async () => {
    setSyncStatus('syncing');
    // Mock sync process
    setTimeout(() => {
      setSyncStatus('success');
      setTimeout(() => setSyncStatus('idle'), 3000);
    }, 2000);
  };

  return (
    <div>
      <PageHeader
        title="Offline Sync"
        description="Synchronize data when back online"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Connection Status</h3>
            {isOnline ? (
              <div className="flex items-center text-green-600">
                <Wifi className="h-5 w-5 mr-2" />
                <span>Online</span>
              </div>
            ) : (
              <div className="flex items-center text-red-600">
                <WifiOff className="h-5 w-5 mr-2" />
                <span>Offline</span>
              </div>
            )}
          </div>
          <p className="text-gray-600">
            {isOnline
              ? 'You are connected to the internet. Data synchronization is available.'
              : 'You are currently offline. Data will be synced when connection is restored.'
            }
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Sync Status</h3>
          <div className="flex items-center space-x-2">
            {syncStatus === 'idle' && <span className="text-gray-600">Ready to sync</span>}
            {syncStatus === 'syncing' && (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                <span className="text-blue-600">Synchronizing...</span>
              </>
            )}
            {syncStatus === 'success' && (
              <>
                <CheckCircle className="h-5 w-5 text-green-600" />
                <span className="text-green-600">Sync completed successfully</span>
              </>
            )}
            {syncStatus === 'error' && (
              <>
                <AlertCircle className="h-5 w-5 text-red-600" />
                <span className="text-red-600">Sync failed</span>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h3 className="text-lg font-semibold mb-4">Pending Offline Data</h3>
        <div className="space-y-3">
          {mockOfflineData.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
              <div>
                <p className="font-medium">{item.type}</p>
                <p className="text-sm text-gray-600">{item.count} items pending sync</p>
              </div>
              <span className="px-2 py-1 text-xs bg-yellow-100 text-yellow-800 rounded-full">
                Pending
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleSync}
          disabled={!isOnline || syncStatus === 'syncing'}
          className="inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 px-8 py-3 text-lg bg-blue-600 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {syncStatus === 'syncing' ? 'Syncing...' : 'Sync All Data'}
        </button>
      </div>
    </div>
  );
}