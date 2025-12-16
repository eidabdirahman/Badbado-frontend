'use client';

import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { forwardRef } from 'react';

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helperText?: string;
  options?: { value: string; label: string }[];
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, helperText, disabled, options, children, ...props }, ref) => {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-1"
      >
        {label && (
          <label className={cn(
            "block text-sm font-medium",
            disabled ? "text-gray-400" : "text-gray-900",
            error && "text-red-700"
          )}>
            {label}
          </label>
        )}
        <select
          ref={ref}
          disabled={disabled}
          className={cn(
            // Base styles - force light mode
            'w-full px-3 py-2 border rounded-lg shadow-sm transition-all duration-200',
            // Force light background and dark text
            'bg-white text-gray-900',
            // Border colors
            'border-gray-300',
            // Focus states
            'focus:outline-none focus:ring-2 focus:border-transparent',
            'focus:ring-blue-500 focus:bg-white focus:text-gray-900',
            // Hover states
            'hover:border-gray-400',
            // Disabled states
            'disabled:bg-gray-50 disabled:text-gray-500 disabled:border-gray-200 disabled:cursor-not-allowed',
            // Error states
            error && 'border-red-500 focus:ring-red-500 text-red-900',
            className
          )}
          style={{
            backgroundColor: '#ffffff',
            color: '#111827',
            borderColor: disabled ? '#e5e7eb' : error ? '#ef4444' : '#d1d5db'
          }}
          {...props}
        >
          {options ? options.map(option => (
            <option key={option.value} value={option.value} className="text-gray-900 bg-white dark:text-gray-100 dark:bg-gray-800">
              {option.label}
            </option>
          )) : children}
        </select>
        {error && (
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        )}
        {helperText && !error && (
          <p className="text-sm text-gray-600 dark:text-gray-400">{helperText}</p>
        )}
      </motion.div>
    );
  }
);

Select.displayName = 'Select';

export default Select;