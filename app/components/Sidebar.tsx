'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Info,
  Cog,
  List,
  Map,
  TrendingUp,
  Phone,
  LogIn,
  UserPlus,
  LayoutDashboard,
  Users,
  Shield,
  Package,
  Truck,
  CreditCard,
  Settings,
  FileText,
  Heart,
  BarChart,
  ClipboardList,
  WifiOff,
  Plus,
  MessageCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import BrandLogo from './BrandLogo';

const iconMap = {
  Home,
  Info,
  Cog,
  List,
  Map,
  TrendingUp,
  Phone,
  LogIn,
  UserPlus,
  LayoutDashboard,
  Users,
  Shield,
  Package,
  Truck,
  CreditCard,
  Settings,
  FileText,
  Heart,
  BarChart,
  ClipboardList,
  WifiOff,
  Plus,
  MessageCircle,
};

interface NavItem {
  href: string;
  label: string;
  icon: string;
}

interface SidebarProps {
  items: NavItem[];
}

export const Sidebar = ({ items }: SidebarProps) => {
  const pathname = usePathname();

  return (
    <div className="w-64 bg-white border-r border-gray-200 h-full">
      <div className="p-4 border-b border-gray-200">
        <BrandLogo size="md" href="/admin/dashboard" />
      </div>
      <nav className="px-2">
        <ul className="space-y-1">
          {items.map((item) => {
            const Icon = iconMap[item.icon as keyof typeof iconMap];
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors',
                    isActive
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                  )}
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};