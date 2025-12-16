import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import { Plus, Edit, Trash2 } from 'lucide-react';

const mockUsers = [
  { id: 1, name: 'Ahmed Hassan', email: 'ahmed@badbado.org', role: 'FIELD', status: 'Active', lastLogin: '2024-01-15' },
  { id: 2, name: 'Fatima Ali', email: 'fatima@badbado.org', role: 'ADMIN', status: 'Active', lastLogin: '2024-01-14' },
  { id: 3, name: 'Mohamed Omar', email: 'mohamed@unicef.org', role: 'NGO', status: 'Active', lastLogin: '2024-01-13' },
  { id: 4, name: 'Amina Yusuf', email: 'amina@who.org', role: 'NGO', status: 'Inactive', lastLogin: '2024-01-10' },
  { id: 5, name: 'Hassan Ibrahim', email: 'hassan@audit.org', role: 'AUDITOR', status: 'Active', lastLogin: '2024-01-12' },
];

const columns = [
  { key: 'name' as const, header: 'Name' },
  { key: 'email' as const, header: 'Email' },
  { key: 'role' as const, header: 'Role' },
  { key: 'status' as const, header: 'Status' },
  { key: 'lastLogin' as const, header: 'Last Login' },
];

export default function AdminUsersPage() {
  return (
    <div>
      <PageHeader
        title="User Management"
        description="Manage system users and their roles"
        actions={
          <Button variant="primary">
            <Plus className="h-4 w-4 mr-2" />
            Add User
          </Button>
        }
      />

      <div className="bg-white rounded-lg shadow-md p-6">
        <Table
          data={mockUsers}
          columns={columns}
        />
      </div>
    </div>
  );
}