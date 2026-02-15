// components/NewsletterSection.tsx
'use client';

import React, { useState } from 'react';
import { FiMail, FiCheck } from 'react-icons/fi';

const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      console.log('Subscribing email:', email);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 border border-gray-100 shadow-sm flex flex-col lg:flex-row items-center gap-6 sm:gap-8 lg:gap-10">
      <div className="shrink-0 bg-[#2bee6c]/20 p-4 sm:p-5 md:p-6 rounded-full">
        {isSubscribed ? (
          <FiCheck className="text-4xl sm:text-5xl md:text-[60px] text-[#2bee6c]" />
        ) : (
          <FiMail className="text-4xl sm:text-5xl md:text-[60px] text-[#2bee6c]" />
        )}
      </div>
      
      <div className="grow space-y-1 sm:space-y-2 text-center lg:text-left">
        <h3 className="text-2xl sm:text-3xl font-black tracking-tighter uppercase">
          Don't miss a <span className="text-[#2bee6c] italic">beat.</span>
        </h3>
        <p className="text-sm sm:text-base text-gray-500">
          Subscribe for early access to sales, new launches, and exclusive tech insights.
        </p>
      </div>
      
      <div className="w-full lg:w-auto lg:min-w-100">
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 sm:gap-3">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            className="grow bg-gray-100 border-none rounded-xl py-3 sm:py-4 px-4 sm:px-6 focus:ring-2 focus:ring-[#2bee6c]/50 text-sm"
            required
            disabled={isSubscribed}
          />
          <button
            type="submit"
            className={`
              px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-bold uppercase tracking-widest text-xs whitespace-nowrap transition-all
              ${isSubscribed 
                ? 'bg-green-500 text-white' 
                : 'bg-[#0f172a] text-white hover:bg-[#2bee6c] hover:text-[#0f172a]'
              }
            `}
            disabled={isSubscribed}
          >
            {isSubscribed ? 'Subscribed!' : 'Subscribe'}
          </button>
        </form>
        <p className="text-[10px] text-gray-400 mt-3 text-center lg:text-left">
          By subscribing, you agree to our Privacy Policy and Terms of Service.
        </p>
      </div>
    </section>
  );
};

export default NewsletterSection;