'use client';

import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

interface AuthCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export default function AuthCard({ title, children, className }: AuthCardProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={cn(
          'w-full max-w-md bg-white rounded-lg shadow-lg p-8',
          className
        )}
      >
        <h2 className="text-2xl font-bold text-center text-gray-900 mb-6">
          {title}
        </h2>
        {children}
      </motion.div>
    </div>
  );
}