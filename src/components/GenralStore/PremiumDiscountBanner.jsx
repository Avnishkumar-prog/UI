import React from 'react';
import { Gift, Sparkles } from 'lucide-react';

const PremiumDiscountBanner = () => {
  return (
    <div className="w-full flex justify-center py-6 md:py-10 px-4 bg-gray-50">
      <div className="w-full max-w-6xl overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-gradient-to-r from-violet-600 via-indigo-600 to-indigo-700 shadow-[0_25px_80px_-15px_rgba(79,70,229,0.25)] flex flex-col md:flex-row items-center justify-between p-6 md:px-10 md:py-6 relative group">
        
        {/* Subtle Background Glow Effect */}
        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500"></div>

        {/* Left Section: Icon & Text */}
        <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 relative z-10 text-center md:text-left">
          
          {/* Icon Section - Hidden on very small screens or made smaller */}
          <div className="relative shrink-0">
            <div className="absolute inset-0 rounded-full bg-white opacity-[0.15] blur-xl"></div>
            <div className="relative p-3 md:p-4 rounded-full bg-white/10 border border-white/10 text-white shadow-inner flex items-center justify-center">
              <Gift size={24} className="md:w-[26px] md:h-[26px]" strokeWidth={1.5} />
            </div>
          </div>

          {/* Text Content */}
          <div className="space-y-1.5 flex flex-col items-center md:items-start justify-center">
            
            {/* Top Text */}
            <div className="flex items-center gap-2 text-white/90 text-[11px] md:text-[13px] font-semibold uppercase tracking-[0.1em] md:tracking-[0.15em] opacity-90">
              <Sparkles size={14} className="text-violet-300 md:w-4 md:h-4" strokeWidth={1.5} />
              <span>Exciting Offer <span className="text-violet-200">Only on Monday</span></span>
            </div>

            {/* Main Title */}
            <h2 className="text-xl md:text-2xl lg:text-3xl font-black text-white tracking-tight drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)]">
              Get discount <span className="text-indigo-100/90 font-extrabold">up to</span> <span className="text-white">10%</span>
            </h2>
          </div>
        </div>

        {/* Right Section: Button */}
        <div className="relative z-10 mt-6 md:mt-0 w-full md:w-auto">
          <button className="w-full md:w-auto flex items-center justify-center px-8 md:px-10 py-3 md:py-4 rounded-full bg-white text-indigo-700 text-sm md:text-base font-bold tracking-tight shadow-md hover:bg-white/95 hover:-translate-y-0.5 hover:shadow-xl transition-all duration-300">
            Shop Now
          </button>
        </div>

        {/* Decorative subtle gradient background circle */}
        <div className="absolute -bottom-24 -left-24 h-48 md:h-60 w-48 md:w-60 rounded-full bg-white opacity-[0.05] blur-3xl pointer-events-none"></div>

      </div>
    </div>
  );
};

export default PremiumDiscountBanner;