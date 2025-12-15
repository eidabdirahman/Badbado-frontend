import { PageHeader } from '../../components/PageHeader';

export default function OfflineSyncPage() {
  return (
    <div>
      <PageHeader
        title="Offline Sync"
        description="Synchronize data when back online"
      />
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-600">Offline data synchronization tools would go here.</p>
      </div>
    </div>
  );
}