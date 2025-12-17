'use client';

import { useState, useEffect } from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import { getUnsyncedData, markAsSynced } from '../lib/indexedDB';

export default function OfflineStatus() {
  const [isOnline, setIsOnline] = useState(true);
  const [showStatus, setShowStatus] = useState(false);

  useEffect(() => {
    // Check initial status
    setIsOnline(navigator.onLine);

    const handleOnline = async () => {
      setIsOnline(true);
      setShowStatus(true);
      // Hide status after 3 seconds
      setTimeout(() => setShowStatus(false), 3000);

      // Sync offline data when coming back online
      try {
        const unsyncedData = await getUnsyncedData();
        if (unsyncedData.length > 0) {
          console.log('Syncing offline data...', unsyncedData.length, 'items');

          // Send data to server
          for (const data of unsyncedData) {
            try {
              const response = await fetch('/api/sync', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
              });

              if (response.ok) {
                await markAsSynced(data.id);
                console.log('Synced item:', data.id);
              }
            } catch (error) {
              console.error('Failed to sync item:', data.id, error);
            }
          }

          // Notify user of sync completion
          if ('serviceWorker' in navigator) {
            navigator.serviceWorker.ready.then((registration) => {
              if ('sync' in registration) {
                (registration as any).sync.register('background-sync');
              }
            });
          }
        }
      } catch (error) {
        console.error('Sync failed:', error);
      }
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowStatus(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Listen for service worker messages
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.addEventListener('message', (event) => {
        if (event.data && event.data.type === 'SYNC_COMPLETE') {
          console.log('Offline data synced:', event.data.message);
          // Could show a toast notification here
        }
      });
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  if (!showStatus) return null;

  return (
    <div className={`fixed top-4 right-4 z-50 transition-all duration-300 ${
      showStatus ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
    }`}>
      <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg shadow-lg ${
        isOnline
          ? 'bg-green-100 text-green-800 border border-green-200'
          : 'bg-red-100 text-red-800 border border-red-200'
      }`}>
        {isOnline ? (
          <Wifi className="h-4 w-4" />
        ) : (
          <WifiOff className="h-4 w-4" />
        )}
        <span className="text-sm font-medium">
          {isOnline ? 'Back Online' : 'Offline Mode'}
        </span>
      </div>
    </div>
  );
}