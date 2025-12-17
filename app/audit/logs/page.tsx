'use client';

import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import Badge from '../../components/Badge';
import { Clock, User, CheckCircle, XCircle, AlertTriangle } from 'lucide-react';

const mockAuditLogs = [
  {
    id: 1,
    timestamp: '2024-01-15 14:30:25',
    user: 'Admin User',
    action: 'Approved Aid Request',
    details: 'Approved food aid request from Red Cross for Mogadishu',
    type: 'Approval',
    outcome: 'Success',
  },
  {
    id: 2,
    timestamp: '2024-01-15 13:45:12',
    user: 'System',
    action: 'Blocked Double Aid',
    details: 'Prevented duplicate aid delivery to same beneficiary within 30 days',
    type: 'Block',
    outcome: 'Blocked',
  },
  {
    id: 3,
    timestamp: '2024-01-15 12:20:33',
    user: 'Admin User',
    action: 'Rejected Field Report',
    details: 'Rejected medical supplies report due to insufficient verification',
    type: 'Rejection',
    outcome: 'Rejected',
  },
  {
    id: 4,
    timestamp: '2024-01-15 11:15:47',
    user: 'Field Officer Ahmed',
    action: 'Submitted Report',
    details: 'Submitted needs assessment report for Hargeisa region',
    type: 'Submission',
    outcome: 'Pending',
  },
  {
    id: 5,
    timestamp: '2024-01-15 10:30:18',
    user: 'NGO UNICEF',
    action: 'Uploaded Delivery Proof',
    details: 'Uploaded proof of medical supplies distribution',
    type: 'Upload',
    outcome: 'Success',
  },
];

const columns = [
  { key: 'timestamp' as const, header: 'Timestamp' },
  { key: 'user' as const, header: 'User' },
  { key: 'action' as const, header: 'Action' },
  { key: 'type' as const, header: 'Type' },
  { key: 'outcome' as const, header: 'Outcome' },
];

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'Approval': return <CheckCircle className="h-4 w-4 text-green-600" />;
    case 'Rejection': return <XCircle className="h-4 w-4 text-red-600" />;
    case 'Block': return <AlertTriangle className="h-4 w-4 text-orange-600" />;
    case 'Submission': return <User className="h-4 w-4 text-blue-600" />;
    case 'Upload': return <Clock className="h-4 w-4 text-purple-600" />;
    default: return <Clock className="h-4 w-4 text-gray-600" />;
  }
};

const getOutcomeColor = (outcome: string) => {
  switch (outcome) {
    case 'Success': return 'bg-green-100 text-green-800';
    case 'Rejected': return 'bg-red-100 text-red-800';
    case 'Blocked': return 'bg-orange-100 text-orange-800';
    case 'Pending': return 'bg-yellow-100 text-yellow-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export default function AuditLogsPage() {
  const dataWithActions = mockAuditLogs.map(log => ({
    ...log,
    type: (
      <div className="flex items-center">
        {getTypeIcon(log.type)}
        <span className="ml-2">{log.type}</span>
      </div>
    ),
    outcome: (
      <Badge className={getOutcomeColor(log.outcome)}>
        {log.outcome}
      </Badge>
    ),
  }));

  return (
    <div>
      <PageHeader
        title="Audit Logs"
        description="System decision logs and transparency records"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-2">System Activity Logs</h3>
          <p className="text-sm text-gray-600">Complete audit trail of all system decisions, approvals, and blocks</p>
        </div>

        <Table data={dataWithActions} columns={columns} />

        <div className="mt-8 space-y-4">
          <h4 className="text-md font-medium text-gray-900">Detailed Log Entries</h4>
          {mockAuditLogs.map(log => (
            <div key={log.id} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center">
                  {getTypeIcon(log.type)}
                  <div className="ml-3">
                    <h5 className="font-medium text-gray-900">{log.action}</h5>
                    <p className="text-sm text-gray-600">by {log.user} • {log.timestamp}</p>
                  </div>
                </div>
                <Badge className={getOutcomeColor(log.outcome)}>
                  {log.outcome}
                </Badge>
              </div>
              <div className="bg-gray-50 p-3 rounded-lg">
                <p className="text-sm text-gray-700">{log.details}</p>
              </div>
              <div className="mt-2 text-xs text-gray-500">
                Log ID: {log.id} • Type: {log.type}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}