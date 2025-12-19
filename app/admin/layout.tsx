'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../contexts/auth';
import { Sidebar } from '../components/Sidebar';
import RoleTopBar from '../components/RoleTopBar';
const adminNavItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/admin/aid-requests', label: 'Aid Requests', icon: 'FileText' },
  { href: '/admin/distributions', label: 'Distributions', icon: 'Truck' },
  { href: '/admin/articles', label: 'Articles', icon: 'FileText' },
  { href: '/admin/questions', label: 'Questions', icon: 'MessageCircle' },
  { href: '/admin/reports', label: 'Reports', icon: 'FileText' },
  { href: '/admin/audit-logs', label: 'Audit Logs', icon: 'FileText' },
  { href: '/admin/users', label: 'Users', icon: 'Users' },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isAuthenticated } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/login');
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <Sidebar items={adminNavItems} />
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