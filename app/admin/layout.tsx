'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../contexts/auth';
import { Sidebar } from '../components/Sidebar';
import { Navbar } from '../components/Navbar';
const adminNavItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/admin/users', label: 'Users', icon: 'Users' },
  { href: '/admin/roles', label: 'Roles', icon: 'Shield' },
  { href: '/admin/beneficiaries', label: 'Beneficiaries', icon: 'Users' },
  { href: '/admin/aid-requests', label: 'Aid Requests', icon: 'FileText' },
  { href: '/admin/inventory', label: 'Inventory', icon: 'Package' },
  { href: '/admin/distributions', label: 'Distributions', icon: 'Truck' },
  { href: '/admin/payments', label: 'Payments', icon: 'CreditCard' },
  { href: '/admin/reports', label: 'Reports', icon: 'FileText' },
  { href: '/admin/settings', label: 'Settings', icon: 'Settings' },
  { href: '/admin/audit-logs', label: 'Audit Logs', icon: 'FileText' },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { currentUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'ADMIN') {
      router.push('/unauthorized');
    }
  }, [currentUser, router]);

  if (!currentUser || currentUser.role !== 'ADMIN') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <Sidebar items={adminNavItems} />
        <div className="flex-1 flex flex-col">
          <Navbar />
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}