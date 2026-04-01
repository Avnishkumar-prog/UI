import React from 'react';
import { Store, MapPin, ShoppingBag } from 'lucide-react';

const StoreHeader = () => {
  return (
    <header className="relative w-full py-8 md:py-12 overflow-hidden font-sans">
      {/* Premium Deep Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0f172a] via-[#1e1b4b] to-[#064e3b]"></div>
      
      {/* Animated Light Blobs (Premium Touch) */}
      <div className="absolute -top-10 -left-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-[80px]"></div>
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-indigo-500/20 rounded-full blur-[80px]"></div>

      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center">
        
        {/* Compact Logo Section */}
        <div className="flex flex-col items-center gap-3 mb-6">
          <div className="bg-white/10 backdrop-blur-xl p-3 rounded-2xl border border-white/20 shadow-xl">
            <Store size={32} className="text-emerald-400" strokeWidth={2} />
          </div>
          <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1 rounded-full">
            <MapPin size={12} className="text-emerald-400" />
            <span className="text-white/70 text-[10px] font-bold uppercase tracking-[0.2em]">Sawad Bhandar</span>
          </div>
        </div>

        {/* Minimal Typography */}
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-5xl font-black text-white tracking-tighter uppercase">
            All-in-One <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-indigo-400">Store</span>
          </h1>
          <p className="text-white/50 text-xs md:text-sm font-medium tracking-wide max-w-xs mx-auto">
            Premium daily essentials delivered with care.
          </p>
        </div>

        {/* Sleek Action Button */}
        <button className="mt-8 group relative flex items-center gap-3 bg-white text-[#0f172a] px-8 py-3 rounded-full font-bold transition-all hover:pr-10 active:scale-95 shadow-2xl shadow-emerald-500/20">
          <ShoppingBag size={18} />
          <span className="text-sm uppercase tracking-tight">Start Shopping</span>
          <div className="absolute right-4 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1">
            →
          </div>
        </button>

      </div>
    </header>
  );
};

export default StoreHeader;