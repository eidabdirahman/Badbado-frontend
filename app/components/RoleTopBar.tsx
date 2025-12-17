'use client';

import { useAuth } from '../contexts/auth';
import Badge from './Badge';
import OfflineStatus from './OfflineStatus';
import { LogOut, User } from 'lucide-react';

export default function RoleTopBar() {
  const { isAuthenticated, role, logout } = useAuth();

  if (!isAuthenticated || !role) return null;

  const roleLabels = {
    FIELD: 'Field Officer',
    ADMIN: 'Administrator',
    NGO: 'NGO / Donor',
    AUDITOR: 'Auditor',
  };

  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <User className="h-8 w-8 text-gray-600" />
          <div>
            <p className="text-sm text-gray-600">Welcome back</p>
            <p className="font-medium text-gray-900">User</p>
          </div>
          <Badge variant="secondary" className="ml-4">
            {roleLabels[role]}
          </Badge>
        </div>
        <div className="flex items-center space-x-4">
          {role === 'FIELD' && <OfflineStatus />}
          <button
            onClick={logout}
            className="inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 px-3 py-1.5 text-sm border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 flex items-center space-x-2"
          >
            <LogOut className="h-4 w-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}