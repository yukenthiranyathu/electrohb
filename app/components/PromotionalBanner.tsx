// components/PromotionalBanner.tsx
import React from 'react';
import Link from 'next/link';

interface BannerProps {
  variant: 'gaming' | 'audio';
}

const PromotionalBanner: React.FC<BannerProps> = ({ variant }) => {
  const gamingConfig = {
    bgColor: 'bg-[#1e3a8a]',
    title: 'Gaming',
    titleSpan: 'Evolved.',
    description: 'Save up to 40% on next-gen consoles and gaming peripherals this weekend.',
    buttonText: 'Shop Gaming Deals',
    buttonVariant: 'primary',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCT4BvO9d_BclZ0f05vB7V6flQDunTOJaRh4bYPg3AwGPmgNzvTMp9K_6_9BKKV8bLHe9raFawJ49FHd8mi__sKMoj6aoCrdP19CtwkMRN4pVNCYvC3XbieWk34_UUgLBZy5Sa0v3wC88z07VNwjF46g1w0RwDKvmizQRZx3xPWQpgpkL0D121o8a32qgQJdW9GV9BbnCl5k0VdM_J6zz93ZrsIxsTikQJxJ9plPejO5iuZWDv8TUjAO7AHzbBYY7sUL3kwaMZ-ddE',
    imageAlt: 'Retro tech collection on a wooden desk',
  };

  const audioConfig = {
    bgColor: 'bg-[#2bee6c]',
    title: 'Home',
    titleSpan: 'Theater.',
    description: 'Experience cinema at home with our premium OLED collection and sound systems.',
    buttonText: 'Explore Audio',
    buttonVariant: 'dark',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBbr4rOzrrNBo5lHvH9X-IkISg4v5xCSVKnYbG7k2s1nQk1tMA5M8PeGRPr4Jz_-WEalVQoyRNdk-V0vISoAbIUENzD01TsK9YWCxwkUzLcrKwsMqqYih9Wi0z-w9HsU8zAzidL9BdFz0RoSSkAM63uUng6e8vZeNT0DNEXWTKWcH--s5op2UVttxaS8XD91po74ivjj_mTEPDW7C18dsQVn9VNDlcJTGK9zaUbN_aqWf1rY7BMNcQhNLP9FuyOUXiLcgvpxnclnrc',
    imageAlt: 'Close-up of high-quality audio equipment',
  };

  const config = variant === 'gaming' ? gamingConfig : audioConfig;

  return (
    <div className={`relative h-62.5 sm:h-70 md:h-75 rounded-2xl sm:rounded-3xl overflow-hidden ${config.bgColor} group`}>
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40 sm:opacity-50 transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url('${config.imageUrl}')` }}
        aria-label={config.imageAlt}
      />
      
      <div className="relative z-10 h-full flex flex-col justify-center p-6 sm:p-8 md:p-10 max-w-xs sm:max-w-sm">
        <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tighter uppercase italic">
          {config.title} <span className={variant === 'gaming' ? 'text-[#2bee6c]' : 'text-white'}>{config.titleSpan}</span>
        </h3>
        
        <p className={variant === 'gaming' ? 'text-blue-100 text-xs sm:text-sm mt-2' : 'text-[#0f172a]/80 text-xs sm:text-sm mt-2'}>
          {config.description}
        </p>
        
        <button
          className={`
            w-fit font-black px-4 sm:px-5 md:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl text-[10px] sm:text-xs uppercase tracking-widest transition-all mt-4
            ${config.buttonVariant === 'primary'
              ? 'bg-[#2bee6c] text-[#0f172a] hover:bg-white'
              : 'bg-[#0f172a] text-white hover:bg-[#1e293b]'
            }
          `}
        >
          {config.buttonText}
        </button>
      </div>
    </div>
  );
};

export default PromotionalBanner;