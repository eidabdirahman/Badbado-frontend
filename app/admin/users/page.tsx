'use client';

import { useState } from 'react';
import type { ChangeEvent } from 'react';
import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import FormInput from '../../components/FormInput';
import { UserPlus, ToggleLeft, ToggleRight } from 'lucide-react';

const initialUsers = [
  { id: 1, name: 'Ahmed Hassan', email: 'ahmed@badbado.org', role: 'Field Officer', status: 'Active', lastLogin: '2024-01-15' },
  { id: 2, name: 'Fatima Ali', email: 'fatima@badbado.org', role: 'Admin', status: 'Active', lastLogin: '2024-01-14' },
  { id: 3, name: 'Mohamed Omar', email: 'mohamed@unicef.org', role: 'NGO', status: 'Active', lastLogin: '2024-01-13' },
  { id: 4, name: 'Amina Yusuf', email: 'amina@who.org', role: 'NGO', status: 'Inactive', lastLogin: '2024-01-10' },
];

const columns = [
  { key: 'name' as const, header: 'Name' },
  { key: 'email' as const, header: 'Email' },
  { key: 'role' as const, header: 'Role' },
  { key: 'status' as const, header: 'Status' },
  { key: 'lastLogin' as const, header: 'Last Login' },
  { key: 'actions' as const, header: 'Actions' },
];

export default function AdminUsersPage() {
  const [users, setUsers] = useState(initialUsers);
  const [showForm, setShowForm] = useState(false);
  const [formRole, setFormRole] = useState<'NGO' | 'Field Officer'>('NGO');
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleCreateUser = () => {
    if (formData.name && formData.email) {
      const newUser = {
        id: users.length + 1,
        name: formData.name,
        email: formData.email,
        role: formRole,
        status: 'Active',
        lastLogin: 'Never',
      };
      setUsers([...users, newUser]);
      setFormData({ name: '', email: '' });
      setShowForm(false);
    }
  };

  const toggleUserStatus = (id: number) => {
    setUsers(users.map(user =>
      user.id === id
        ? { ...user, status: user.status === 'Active' ? 'Inactive' : 'Active' }
        : user
    ));
  };

  const renderActions = (user: typeof initialUsers[0]) => (
    <Button
      variant="secondary"
      size="sm"
      onClick={() => toggleUserStatus(user.id)}
    >
      {user.status === 'Active' ? <ToggleRight className="h-4 w-4" /> : <ToggleLeft className="h-4 w-4" />}
      {user.status === 'Active' ? 'Disable' : 'Enable'}
    </Button>
  );

  const dataWithActions = users.map(user => ({
    ...user,
    actions: renderActions(user),
  }));

  return (
    <div>
      <PageHeader
        title="Users"
        description="Manage system users"
        actions={
          <div className="flex gap-2">
            <Button variant="primary" onClick={() => { setFormRole('NGO'); setShowForm(true); }}>
              <UserPlus className="h-4 w-4 mr-2" />
              Create NGO User
            </Button>
            <Button variant="primary" onClick={() => { setFormRole('Field Officer'); setShowForm(true); }}>
              <UserPlus className="h-4 w-4 mr-2" />
              Create Field Officer User
            </Button>
          </div>
        }
      />

      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">Create {formRole} User</h3>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <FormInput
              label="Name"
              value={formData.name}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, name: e.target.value })}
            />
            <FormInput
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div className="flex gap-2">
            <Button variant="primary" onClick={handleCreateUser}>Create</Button>
            <Button variant="secondary" onClick={() => setShowForm(false)}>Cancel</Button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md p-6">
        <Table
          data={dataWithActions}
          columns={columns}
        />
      </div>
    </div>
  );
}