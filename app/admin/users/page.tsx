'use client';

import { useState, useEffect } from 'react';
import type { ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/auth';
import { PageHeader } from '../../components/PageHeader';
import { Table } from '../../components/Table';
import Button from '../../components/Button';
import Badge from '../../components/Badge';
import FormInput from '../../components/FormInput';
import Select from '../../components/Select';
import { UserPlus, ToggleLeft, ToggleRight, Loader2, AlertTriangle } from 'lucide-react';
import { apiService } from '../../lib/api';
import toast from 'react-hot-toast';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  assignedRegion?: string;
  isActive: boolean;
  createdAt: string;
}

const columns = [
  { key: 'name' as const, header: 'Name' },
  { key: 'email' as const, header: 'Email' },
  { key: 'role' as const, header: 'Role' },
  { key: 'assignedRegion' as const, header: 'Region' },
  { key: 'status' as const, header: 'Status' },
  { key: 'createdAt' as const, header: 'Created' },
  { key: 'actions' as const, header: 'Actions' },
];

const regions = [
  { value: 'Maroodi Jeex', label: 'Maroodi Jeex' },
  { value: 'Togdheer', label: 'Togdheer' },
  { value: 'Awdal', label: 'Awdal' },
  { value: 'Sanaag', label: 'Sanaag' },
  { value: 'Sool', label: 'Sool' },
  { value: 'Sahil', label: 'Sahil' },
];

export default function AdminUsersPage() {
  const { isAuthenticated, role } = useAuth();
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string>('');
  const [showForm, setShowForm] = useState(false);
  const [formRole, setFormRole] = useState<'ngo' | 'field_officer' | 'audit'>('ngo');
  const [formData, setFormData] = useState({ name: '', email: '', password: '', assignedRegion: '' });
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
      return;
    }

    if (role !== 'admin') {
      router.push('/unauthorized');
      return;
    }

    fetchUsers();
  }, [isAuthenticated, role, router]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await apiService.getUsers();
      if (response.success && response.data) {
        setUsers(response.data);
      } else {
        setError(response.message || 'Failed to load users');
      }
    } catch (err) {
      setError('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async () => {
    if (!formData.name || !formData.email || !formData.password) return;
    if (formRole === 'field_officer' && !formData.assignedRegion) return;

    try {
      setCreating(true);
      const userData: any = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formRole
      };
      if (formRole === 'field_officer') {
        userData.assignedRegion = formData.assignedRegion;
      }
      const response = await apiService.createUser(userData);

      if (response.success) {
        setFormData({ name: '', email: '', password: '', assignedRegion: '' });
        setShowForm(false);
        fetchUsers(); // Refresh the list
        toast.success(`${formRole.replace('_', ' ').toUpperCase()} user created successfully`);
      } else {
        setError(response.message || 'Failed to create user');
      }
    } catch (err) {
      setError('Failed to create user');
    } finally {
      setCreating(false);
    }
  };

  const toggleUserStatus = async (userId: number, currentStatus: boolean) => {
    try {
      const response = await apiService.updateUserStatus(userId, !currentStatus);
      if (response.success) {
        fetchUsers(); // Refresh the list
        toast.success(`User ${!currentStatus ? 'enabled' : 'disabled'} successfully`);
      } else {
        setError(response.message || 'Failed to update user status');
      }
    } catch (err) {
      setError('Failed to update user status');
    }
  };

  const renderActions = (user: User) => (
    <Button
      variant="secondary"
      size="sm"
      onClick={() => toggleUserStatus(user.id, user.isActive)}
    >
      {user.isActive ? <ToggleRight className="h-4 w-4" /> : <ToggleLeft className="h-4 w-4" />}
      {user.isActive ? 'Disable' : 'Enable'}
    </Button>
  );

  const dataWithActions = users.map(user => ({
    ...user,
    assignedRegion: user.assignedRegion || 'N/A',
    status: user.isActive ? 'Active' : 'Inactive',
    createdAt: new Date(user.createdAt).toLocaleDateString(),
    actions: renderActions(user),
  }));

  if (!isAuthenticated || role !== 'admin') {
    return null;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error && !showForm) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <AlertTriangle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Error Loading Users</h2>
          <p className="text-gray-600">{error}</p>
          <Button onClick={fetchUsers} className="mt-4">Retry</Button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Users"
        description="Manage system users"
        actions={
          <div className="flex gap-2">
            <Button variant="primary" onClick={() => { setFormRole('ngo'); setShowForm(true); }}>
              <UserPlus className="h-4 w-4 mr-2" />
              Create NGO User
            </Button>
            <Button variant="primary" onClick={() => { setFormRole('field_officer'); setShowForm(true); }}>
              <UserPlus className="h-4 w-4 mr-2" />
              Create Field Officer
            </Button>
            <Button variant="primary" onClick={() => { setFormRole('audit'); setShowForm(true); }}>
              <UserPlus className="h-4 w-4 mr-2" />
              Create Audit User
            </Button>
          </div>
        }
      />

      {error && showForm && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
          {error}
        </div>
      )}

      {showForm && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h3 className="text-lg font-semibold mb-4">Create {formRole.replace('_', ' ').toUpperCase()} User</h3>
          <div className={`grid grid-cols-1 ${formRole === 'field_officer' ? 'md:grid-cols-4' : 'md:grid-cols-3'} gap-4 mb-4`}>
            <FormInput
              label="Name"
              value={formData.name}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <FormInput
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, email: e.target.value })}
              required
            />
            <FormInput
              label="Password"
              type="password"
              value={formData.password}
              onChange={(e: ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, password: e.target.value })}
              required
            />
            {formRole === 'field_officer' && (
              <Select
                label="Assigned Region"
                value={formData.assignedRegion}
                onChange={(e: ChangeEvent<HTMLSelectElement>) => setFormData({ ...formData, assignedRegion: e.target.value })}
                options={regions}
                required
              />
            )}
          </div>
          <div className="flex gap-2">
            <Button variant="primary" onClick={handleCreateUser} disabled={creating}>
              {creating ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Create
            </Button>
            <Button variant="secondary" onClick={() => { setShowForm(false); setError(''); }}>Cancel</Button>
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