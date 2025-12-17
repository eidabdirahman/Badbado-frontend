'use client';

import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import Badge from '../../components/Badge';

const mockFieldReports = [
  {
    id: 1,
    area: 'Mogadishu Central',
    aidType: 'Food Aid',
    officer: 'Ahmed Hassan',
    date: '2024-01-15',
    status: 'Verified',
    adminDecision: 'Approved',
    adminNotes: 'All documentation complete'
  },
  {
    id: 2,
    area: 'Hargeisa North',
    aidType: 'Medical Supplies',
    officer: 'Fatima Ali',
    date: '2024-01-14',
    status: 'Pending',
    adminDecision: 'Under Review',
    adminNotes: 'Awaiting additional verification'
  },
  {
    id: 3,
    area: 'Kismayo Port',
    aidType: 'Water Purification',
    officer: 'Mohamed Omar',
    date: '2024-01-13',
    status: 'Rejected',
    adminDecision: 'Rejected',
    adminNotes: 'Insufficient beneficiary verification'
  },
  {
    id: 4,
    area: 'Baidoa Rural',
    aidType: 'Education Materials',
    officer: 'Amina Yusuf',
    date: '2024-01-12',
    status: 'Verified',
    adminDecision: 'Approved',
    adminNotes: 'School records verified'
  },
];

const columns = [
  { key: 'area' as const, header: 'Area' },
  { key: 'aidType' as const, header: 'Aid Type' },
  { key: 'officer' as const, header: 'Field Officer' },
  { key: 'date' as const, header: 'Date' },
  { key: 'status' as const, header: 'Status' },
  { key: 'adminDecision' as const, header: 'Admin Decision' },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Verified': return 'bg-green-100 text-green-800';
    case 'Pending': return 'bg-yellow-100 text-yellow-800';
    case 'Rejected': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

const getDecisionColor = (decision: string) => {
  switch (decision) {
    case 'Approved': return 'bg-green-100 text-green-800';
    case 'Rejected': return 'bg-red-100 text-red-800';
    case 'Under Review': return 'bg-yellow-100 text-yellow-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

export default function AuditReportsPage() {
  const dataWithActions = mockFieldReports.map(report => ({
    ...report,
    status: (
      <Badge className={getStatusColor(report.status)}>
        {report.status}
      </Badge>
    ),
    adminDecision: (
      <Badge className={getDecisionColor(report.adminDecision)}>
        {report.adminDecision}
      </Badge>
    ),
  }));

  return (
    <div>
      <PageHeader
        title="Field Reports Review"
        description="Monitor and verify field officer reports"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Field Reports</h3>
          <p className="text-sm text-gray-600">Read-only view of all field officer reports and admin decisions</p>
        </div>

        <Table data={dataWithActions} columns={columns} />

        <div className="mt-8 space-y-4">
          <h4 className="text-md font-medium text-gray-900">Report Details</h4>
          {mockFieldReports.map(report => (
            <div key={report.id} className="border border-gray-200 rounded-lg p-4">
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <span className="font-medium text-gray-700">Area:</span> {report.area}
                </div>
                <div>
                  <span className="font-medium text-gray-700">Aid Type:</span> {report.aidType}
                </div>
                <div>
                  <span className="font-medium text-gray-700">Officer:</span> {report.officer}
                </div>
                <div>
                  <span className="font-medium text-gray-700">Date:</span> {report.date}
                </div>
              </div>
              <div className="border-t pt-3">
                <div className="mb-2">
                  <span className="font-medium text-gray-700">Admin Notes:</span>
                </div>
                <p className="text-sm text-gray-600 bg-gray-50 p-2 rounded">{report.adminNotes}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}