'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Calendar, User, LucideIcon } from 'lucide-react';
import Badge from './Badge';

interface KnowledgeCardProps {
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  icon: LucideIcon;
  slug: string;
  featured?: boolean;
  className?: string;
}

export default function KnowledgeCard({
  title,
  excerpt,
  category,
  author,
  date,
  readTime,
  icon: Icon,
  slug,
  featured = false,
  className = '',
}: KnowledgeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden ${featured ? 'md:col-span-2' : ''} ${className}`}
    >
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <Badge variant="primary">{category}</Badge>
          {featured && (
            <Badge variant="success">Featured</Badge>
          )}
        </div>

        <div className="flex items-start space-x-4 mb-4">
          <div className="bg-blue-50 p-2 rounded-lg flex-shrink-0">
            <Icon className="h-6 w-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
              <Link href={`/knowledge/${slug}`} className="hover:text-blue-600 transition-colors">
                {title}
              </Link>
            </h3>
            <p className="text-gray-600 line-clamp-3">{excerpt}</p>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <User className="h-4 w-4" />
              <span>{author}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="h-4 w-4" />
              <span>{date}</span>
            </div>
          </div>
          <span>{readTime} read</span>
        </div>
      </div>
    </motion.div>
  );
}