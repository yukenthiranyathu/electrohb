// components/TrustBadges.tsx
import React from 'react';
import { FiTruck, FiShield, FiRefreshCw, FiHeadphones } from 'react-icons/fi';
import { TrustBadge } from '@/types';

const badges: TrustBadge[] = [
  { id: 1, icon: 'truck', title: 'Fast Delivery', description: 'Free over $500' },
  { id: 2, icon: 'shield', title: 'Secure Payment', description: 'SSL Encrypted' },
  { id: 3, icon: 'refresh', title: '90-Day Returns', description: 'Hassle-free' },
  { id: 4, icon: 'headphones', title: '24/7 Support', description: 'Live assistance' },
];

const getIcon = (iconName: string) => {
  switch(iconName) {
    case 'truck':
      return <FiTruck className="text-xl sm:text-2xl" />;
    case 'shield':
      return <FiShield className="text-xl sm:text-2xl" />;
    case 'refresh':
      return <FiRefreshCw className="text-xl sm:text-2xl" />;
    case 'headphones':
      return <FiHeadphones className="text-xl sm:text-2xl" />;
    default:
      return <FiTruck className="text-xl sm:text-2xl" />;
  }
};

const TrustBadges: React.FC = () => {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {badges.map((badge) => (
        <div
          key={badge.id}
          className="bg-white p-4 sm:p-5 md:p-6 rounded-xl sm:rounded-2xl border border-gray-100 flex items-center gap-3 sm:gap-4 shadow-sm hover:shadow-md transition-shadow"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 bg-[#2bee6c]/10 rounded-full flex items-center justify-center text-[#2bee6c] shrink-0">
            {getIcon(badge.icon)}
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-bold">{badge.title}</h4>
            <p className="text-[10px] sm:text-xs text-gray-500">{badge.description}</p>
          </div>
        </div>
      ))}
    </section>
  );
};

export default TrustBadges;