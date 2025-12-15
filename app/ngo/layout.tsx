'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../contexts/auth';
import { Sidebar } from '../components/Sidebar';
import { Navbar } from '../components/Navbar';
const ngoNavItems = [
  { href: '/ngo/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/ngo/programs', label: 'Programs', icon: 'List' },
  { href: '/ngo/donations', label: 'Donations', icon: 'Heart' },
  { href: '/ngo/distributions', label: 'Distributions', icon: 'Truck' },
  { href: '/ngo/reports', label: 'Reports', icon: 'FileText' },
  { href: '/ngo/analytics', label: 'Analytics', icon: 'BarChart' },
];

export default function NgoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { currentUser } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!currentUser || currentUser.role !== 'NGO') {
      router.push('/unauthorized');
    }
  }, [currentUser, router]);

  if (!currentUser || currentUser.role !== 'NGO') {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        <Sidebar items={ngoNavItems} />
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