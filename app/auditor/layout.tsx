'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../contexts/auth';
import { Sidebar } from '../components/Sidebar';
import { Navbar } from '../components/Navbar';
const auditorNavItems = [
  { href: '/auditor/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/auditor/reports', label: 'Reports', icon: 'FileText' },
  { href: '/auditor/logs', label: 'Logs', icon: 'FileText' },
];

export default function AuditorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { currentUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'AUDITOR') {
      router.push('/unauthorized');
    }
  }, [currentUser, router]);

  if (!currentUser || currentUser.role !== 'AUDITOR') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <Sidebar items={auditorNavItems} />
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