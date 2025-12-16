'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, LucideIcon } from 'lucide-react';

interface ProgramCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  category: string;
  beneficiaries?: number;
  link: string;
  className?: string;
}

export default function ProgramCard({
  title,
  description,
  icon: Icon,
  category,
  beneficiaries,
  link,
  className = '',
}: ProgramCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow duration-300 ${className}`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="bg-blue-50 p-3 rounded-lg">
          <Icon className="h-8 w-8 text-blue-600" />
        </div>
        <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
          {category}
        </span>
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 mb-4 line-clamp-3">{description}</p>

      {beneficiaries && (
        <p className="text-sm text-gray-500 mb-4">
          {beneficiaries.toLocaleString()} beneficiaries
        </p>
      )}

      <Link href={link}>
        <button className="inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 px-4 py-2 text-base border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full justify-between">
          Learn More
          <ArrowRight className="h-4 w-4" />
        </button>
      </Link>
    </motion.div>
  );
}