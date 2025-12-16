'use client';

import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';

const mockAuditLogs = [
  { id: 1, action: 'User Login', user: 'admin@example.com', timestamp: '2024-01-15 10:30:00', details: 'Successful login' },
  { id: 2, action: 'Data Export', user: 'admin@example.com', timestamp: '2024-01-15 09:15:00', details: 'Exported beneficiary data' },
  { id: 3, action: 'Role Update', user: 'admin@example.com', timestamp: '2024-01-14 16:45:00', details: 'Updated user role' },
];

const columns = [
  { key: 'action' as const, header: 'Action' },
  { key: 'user' as const, header: 'User' },
  { key: 'timestamp' as const, header: 'Timestamp' },
  { key: 'details' as const, header: 'Details' },
];

export default function AdminAuditLogsPage() {
  return (
    <div>
      <PageHeader
        title="Audit Logs"
        description="View system activity and audit trails"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <Table data={mockAuditLogs} columns={columns} />
      </div>
    </div>
  );
}