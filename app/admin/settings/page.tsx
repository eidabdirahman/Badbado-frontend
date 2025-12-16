'use client';

import { PageHeader } from '../../components/PageHeader';

export default function AdminSettingsPage() {
  return (
    <div>
      <PageHeader
        title="System Settings"
        description="Configure system-wide settings"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-600">Settings functionality coming soon...</p>
      </div>
    </div>
  );
}