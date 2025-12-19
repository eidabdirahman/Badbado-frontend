'use client';

import Link from 'next/link';
import { useState } from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  href?: string;
  className?: string;
}

export default function BrandLogo({
  size = 'md',
  showText = true,
  href = '/',
  className = ''
}: BrandLogoProps) {
  const [logoError, setLogoError] = useState(false);

  // Size configurations
  const sizeConfig = {
    sm: {
      icon: 'w-6 h-6',
      text: 'text-sm',
      subtitle: 'text-xs'
    },
    md: {
      icon: 'w-8 h-8',
      text: 'text-base',
      subtitle: 'text-xs'
    },
    lg: {
      icon: 'w-10 h-10',
      text: 'text-lg',
      subtitle: 'text-xs'
    }
  };

  const config = sizeConfig[size];

  const LogoContent = () => (
    <div className={`flex items-center space-x-3 ${className}`}>
      {/* Logo Icon */}
      {logoError ? (
        <div className={`${config.icon} bg-blue-600 rounded flex items-center justify-center flex-shrink-0`}>
          <span className="text-white font-bold text-sm">B</span>
        </div>
      ) : (
        <img
          src="/badbado-logo.png"
          alt="Badbado – Aid Management System Logo"
          className={`${config.icon} object-contain flex-shrink-0`}
          onError={() => setLogoError(true)}
        />
      )}

      {/* Text */}
      {showText && (
        <div className="flex flex-col">
          <span className={`${config.text} font-bold text-gray-900 leading-tight`}>
            Badbado
          </span>
          <span className={`${config.subtitle} text-gray-600 leading-tight`}>
            Aid Management System
          </span>
        </div>
      )}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="flex-shrink-0">
        <LogoContent />
      </Link>
    );
  }

  return <LogoContent />;
}