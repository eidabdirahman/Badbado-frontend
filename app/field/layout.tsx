'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../contexts/auth';
import { Sidebar } from '../components/Sidebar';
import RoleTopBar from '../components/RoleTopBar';
const fieldNavItems = [
  { href: '/field/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/field/beneficiaries', label: 'Beneficiaries', icon: 'Users' },
  { href: '/field/beneficiaries/new', label: 'New Beneficiary', icon: 'UserPlus' },
  { href: '/field/needs-assessment', label: 'Needs Assessment', icon: 'ClipboardList' },
  { href: '/field/distribution', label: 'Distribution', icon: 'Truck' },
  { href: '/field/offline-sync', label: 'Offline Sync', icon: 'WifiOff' },
  { href: '/field/reports', label: 'Reports', icon: 'FileText' },
];

export default function FieldLayout({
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
        <Sidebar items={fieldNavItems} />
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