'use client';

import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';

const mockLogs = [
  { id: 1, action: 'User Access', user: 'field@example.com', timestamp: '2024-01-15 10:30:00', details: 'Accessed beneficiary data' },
  { id: 2, action: 'Data Modification', user: 'admin@example.com', timestamp: '2024-01-15 09:15:00', details: 'Updated distribution records' },
  { id: 3, action: 'Report Generation', user: 'auditor@example.com', timestamp: '2024-01-14 16:45:00', details: 'Generated monthly report' },
];

const columns = [
  { key: 'action' as const, header: 'Action' },
  { key: 'user' as const, header: 'User' },
  { key: 'timestamp' as const, header: 'Timestamp' },
  { key: 'details' as const, header: 'Details' },
];

export default function AuditorLogsPage() {
  return (
    <div>
      <PageHeader
        title="Audit Logs"
        description="Review system logs and activities"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <Table data={mockLogs} columns={columns} />
      </div>
    </div>
  );
}