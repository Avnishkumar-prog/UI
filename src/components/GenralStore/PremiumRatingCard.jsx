import React, { useState } from 'react';
import { Star, Send, PhoneCall } from 'lucide-react';

const PremiumRatingCard = () => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  // Reusable star rating component
  const StarIcon = ({ index, filled }) => (
    <div 
      className={`relative p-2 rounded-xl transition-all duration-300 ${filled ? 'bg-amber-500/5 hover:bg-amber-500/10' : 'hover:bg-slate-100'}`}
      onMouseEnter={() => setHoverRating(index)}
      onMouseLeave={() => setHoverRating(0)}
      onClick={() => setRating(index)}
    >
      <Star 
        size={36} 
        strokeWidth={filled ? 1.5 : 2}
        className={`transition-all duration-500 transform ${filled ? 'text-amber-500 scale-105 drop-shadow-[0_4px_10px_rgba(245,158,11,0.2)]' : 'text-slate-300 group-hover:text-amber-300 hover:scale-110'}`}
      />
      {/* Subtle Glow on Hover */}
      {hoverRating >= index && !filled && (
        <div className="absolute inset-0 rounded-xl bg-amber-500 opacity-[0.05] blur-md pointer-events-none"></div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-6">
      
      {/* Premium Container with Glass Effect and Shadows */}
      <div className="relative w-full max-w-lg bg-white p-12 rounded-[2.5rem] border border-slate-100 shadow-[0_30px_90px_-15px_rgba(0,0,0,0.08)] overflow-hidden group">
        
        {/* Subtle Accent Glows */}
        <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-amber-400 opacity-[0.02] blur-[120px]"></div>
        <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-indigo-400 opacity-[0.02] blur-[120px]"></div>

        {/* Text Section */}
        <div className="text-center mb-10 space-y-2.5 relative z-10">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Rate Your Experience
          </h2>
          <p className="text-lg font-medium text-slate-500 leading-relaxed max-w-sm mx-auto">
            Your feedback helps us understand where we shine and where we need to grow.
          </p>
        </div>

        {/* Improved Interactive Star Rating Section */}
        <div className="flex justify-center gap-2.5 mb-10 pb-5 border-b border-slate-100 relative z-10">
          {[1, 2, 3, 4, 5].map((index) => (
            <StarIcon key={index} index={index} filled={rating >= index} />
          ))}
        </div>

        {/* Phone Input with Area Code Placeholder */}
        <div className="space-y-4 mb-10 relative z-10">
          <label className="text-sm font-semibold text-slate-600 tracking-tight flex items-center gap-2">
            <PhoneCall size={16} className="text-slate-400" />
            Registered Phone Number (Optional)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-base font-medium text-slate-400">
              +91
            </span>
            <input 
              type="tel" 
              placeholder="XXXXXXXXXX" 
              className="w-full pl-16 pr-6 py-5 rounded-2xl bg-white border border-slate-200 text-slate-900 placeholder:text-slate-300 focus:outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-500/10 transition-all text-base font-medium"
            />
          </div>
        </div>

        {/* Upgrade Submit Button with Gradient & Animation */}
        <div className="relative z-10">
          <button className="group w-full flex items-center justify-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-br from-indigo-500 via-indigo-600 to-indigo-700 text-white font-bold text-base shadow-lg shadow-indigo-200/50 hover:shadow-indigo-300/50 hover:-translate-y-0.5 transition-all duration-300">
            Submit My Feedback
            <Send size={18} className="transform group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

        {/* Corner Detail (Subtle Graphic) */}
        <div className="absolute -bottom-16 -right-16 h-40 w-40 bg-slate-50 rounded-full group-hover:scale-125 transition-transform duration-700 pointer-events-none"></div>

      </div>
    </div>
  );
};

export default PremiumRatingCard;