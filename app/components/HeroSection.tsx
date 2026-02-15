// components/HeroSection.tsx
import React from 'react';
import Link from 'next/link';
import { FiCreditCard } from 'react-icons/fi';

const HeroSection: React.FC = () => {
  return (
    <section className="relative h-100 sm:h-112.5 md:h-125 rounded-2xl sm:rounded-3xl overflow-hidden bg-[#0f172a] group">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
        style={{
          backgroundImage: `linear-gradient(90deg, rgba(15,23,42,0.95) 0%, rgba(15,23,42,0.4) 100%), url('https://lh3.googleusercontent.com/aida-public/AB6AXuCmYnBYc6PYhYIBOIDHMgK-H90Yddnv1mzT7W8kvEECuXv82zOtmjzYsPMXnHIbf-rdCllZAltDRqheuHqtiIXk77D75TwSqjaKEdLLBhypc4b8vv5zxSokVVoWIbj2RqpN8UT8kL_Okl70JoegiAemglVl_v-bXswornd1xzfarbBacZQkdFNgtK9mHSiUyhpLHKkKRKLOoZSsYVdz44OF7oCJH5EWvCOHwyqXaYQgT5svIFiOpGcRO-8CL11Zoela0Tg7wZMSpsk')`
        }}
        aria-label="Modern sleek smartphone on a futuristic minimalist background"
      />
      
      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 sm:px-8 md:px-12 lg:px-20 max-w-2xl lg:max-w-3xl">
        <span className="inline-block w-fit bg-[#2bee6c] text-[#0f172a] text-[10px] sm:text-xs font-black px-2 sm:px-3 py-1 rounded-full uppercase tracking-widest mb-3 sm:mb-4">
          New Arrival
        </span>
        
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white leading-tight tracking-tighter">
          REVOLUTIONIZE YOUR <span className="text-[#2bee6c] italic">CONNECTION.</span>
        </h2>
        
        <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-lg mt-3 sm:mt-4">
          Experience the future with the all-new X-Pro Series. Professional-grade cameras meet unstoppable 5G power.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8">
          <button className="w-full sm:w-auto bg-[#2bee6c] text-[#0f172a] font-black px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-xl text-xs sm:text-sm uppercase tracking-widest hover:bg-white transition-all transform hover:-translate-y-1">
            Shop X-Pro Now
          </button>
          <button className="w-full sm:w-auto border-2 border-white text-white font-black px-6 sm:px-8 md:px-10 py-3 sm:py-4 rounded-xl text-xs sm:text-sm uppercase tracking-widest hover:bg-white hover:text-[#0f172a] transition-all transform hover:-translate-y-1">
            Learn More
          </button>
        </div>
      </div>
      
      {/* Accent Element - Hidden on mobile/tablet */}
      <div className="hidden lg:block absolute bottom-10 right-10 animate-pulse">
        <div className="bg-[#2bee6c]/20 backdrop-blur-md border border-[#2bee6c]/30 p-4 rounded-2xl flex items-center gap-4">
          <div className="bg-[#2bee6c] text-[#0f172a] p-2 rounded-full">
            <FiCreditCard className="text-2xl" />
          </div>
          <div>
            <p className="text-white text-xs font-bold uppercase">Starting From</p>
            <p className="text-[#2bee6c] text-xl font-black">$899.00</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;