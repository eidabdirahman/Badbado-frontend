'use client';

import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';

const mockRoles = [
  { id: 1, name: 'Administrator', permissions: 'Full Access', users: 5 },
  { id: 2, name: 'Field Officer', permissions: 'Field Operations', users: 15 },
  { id: 3, name: 'NGO Partner', permissions: 'Program Management', users: 8 },
  { id: 4, name: 'Auditor', permissions: 'Read Only', users: 3 },
];

const columns = [
  { key: 'name' as const, header: 'Role Name' },
  { key: 'permissions' as const, header: 'Permissions' },
  { key: 'users' as const, header: 'Users' },
];

export default function AdminRolesPage() {
  return (
    <div>
      <PageHeader
        title="Role Management"
        description="Manage user roles and permissions"
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <Table data={mockRoles} columns={columns} />
      </div>
    </div>
  );
}