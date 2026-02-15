// components/TopInfoBar.tsx
import React from 'react';
import { FiTruck, FiShield } from 'react-icons/fi';

const TopInfoBar: React.FC = () => {
  return (
    <div className="bg-[#0f172a] text-white text-[11px] sm:text-xs py-2 px-3 sm:px-4 md:px-6 flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-0 font-medium tracking-wide">
      <div className="flex flex-wrap justify-center sm:justify-start gap-3 sm:gap-4">
        <span className="flex items-center gap-1">
          <FiTruck className="text-sm sm:text-[14px]" />
          <span className="whitespace-nowrap">FREE SHIPPING ON ORDERS OVER $500</span>
        </span>
        <span className="flex items-center gap-1">
          <FiShield className="text-sm sm:text-[14px]" />
          <span className="whitespace-nowrap">2-YEAR WARRANTY</span>
        </span>
      </div>
      <div className="flex gap-3 sm:gap-4">
        <a href="#" className="hover:text-[#2bee6c] transition-colors whitespace-nowrap text-[11px] sm:text-xs">Store Locator</a>
        <a href="#" className="hover:text-[#2bee6c] transition-colors whitespace-nowrap text-[11px] sm:text-xs">Track Order</a>
      </div>
    </div>
  );
};

export default TopInfoBar;