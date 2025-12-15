'use client';

import { motion } from 'framer-motion';
import { BarChart3, TrendingUp, PieChart } from 'lucide-react';

interface ChartPlaceholderProps {
  type?: 'bar' | 'line' | 'pie';
  title: string;
  description?: string;
  className?: string;
}

export default function ChartPlaceholder({
  type = 'bar',
  title,
  description,
  className = '',
}: ChartPlaceholderProps) {
  const icons = {
    bar: BarChart3,
    line: TrendingUp,
    pie: PieChart,
  };

  const Icon = icons[type];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`bg-white rounded-xl shadow-lg p-6 border border-gray-100 ${className}`}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <div className="bg-blue-50 p-2 rounded-lg">
          <Icon className="h-6 w-6 text-blue-600" />
        </div>
      </div>

      <div className="h-48 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center">
        <div className="text-center">
          <Icon className="h-12 w-12 text-blue-400 mx-auto mb-2" />
          <p className="text-sm text-gray-500">Chart visualization</p>
          {description && (
            <p className="text-xs text-gray-400 mt-1">{description}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
}