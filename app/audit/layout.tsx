'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../contexts/auth';
import { Sidebar } from '../components/Sidebar';
import RoleTopBar from '../components/RoleTopBar';

const auditNavItems = [
  { href: '/audit/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/audit/reports', label: 'Reports', icon: 'FileText' },
  { href: '/audit/history', label: 'Aid History', icon: 'Truck' },
  { href: '/audit/logs', label: 'Audit Logs', icon: 'FileText' },
];

export default function AuditLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated, role } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    } else if (role !== 'AUDIT') {
      router.push('/unauthorized');
    }
  }, [isAuthenticated, role, router]);

  if (!isAuthenticated || role !== 'AUDIT') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <Sidebar items={auditNavItems} />
        <div className="flex-1 flex flex-col">
          <RoleTopBar />
          <main className="flex-1 p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}