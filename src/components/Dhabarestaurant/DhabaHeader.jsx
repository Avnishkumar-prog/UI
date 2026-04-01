import React from 'react';
import { MapPin, Clock, UtensilsCrossed } from 'lucide-react';

const DhabaHeader = ({ 
  title = "Dhaba Restaurant", 
  tagline = "Authentic Flavors, Traditional Taste",
  location = "Highway 1, Punjab",
  timing = "Open 24/7" 
}) => {
  return (
    <header className="relative w-full bg-[#1A1A1A] border-b border-[#333] shadow-lg overflow-hidden">
      {/* Subtle Gradient Glow for Depth */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#2C2C2C] via-transparent to-[#2C2C2C] opacity-50"></div>

      <div className="relative z-10 container mx-auto px-6 py-4 md:py-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Section: Branding */}
        <div className="flex items-center gap-5 group">
          <div className="p-3 bg-[#EAB308] rounded-xl shadow-[0_0_15px_rgba(234,179,8,0.3)] transition-transform duration-300 group-hover:-rotate-3">
            <UtensilsCrossed size={28} className="text-[#1A1A1A]" strokeWidth={2.5} />
          </div>
          
          <div className="text-center md:text-left">
            <h1 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight leading-tight">
              {title}
            </h1>
            <p className="text-[10px] md:text-xs font-semibold text-[#EAB308] uppercase tracking-[0.3em] opacity-90">
              {tagline}
            </p>
          </div>
        </div>

        {/* Right Section: Info Pills */}
        <div className="flex flex-col sm:flex-row items-center gap-3 md:gap-6">
          {/* Location Pill */}
          <div className="flex items-center gap-2 bg-[#262626] border border-[#333] px-4 py-2 rounded-lg transition-colors hover:border-[#EAB308]/50">
            <MapPin size={16} className="text-[#EAB308]" />
            <span className="text-gray-300 text-sm font-medium tracking-wide">
              {location}
            </span>
          </div>
          
          {/* Timing Pill */}
          <div className="flex items-center gap-2 bg-[#262626] border border-[#333] px-4 py-2 rounded-lg transition-colors hover:border-[#EAB308]/50">
            <Clock size={16} className="text-[#EAB308]" />
            <span className="text-gray-300 text-sm font-medium tracking-wide">
              {timing}
            </span>
          </div>
        </div>

      </div>

      {/* Bottom Accent Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#EAB308] to-transparent opacity-40"></div>
    </header>
  );
};

export default DhabaHeader;