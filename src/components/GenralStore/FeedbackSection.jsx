import React, { useState } from 'react';
import { Gift, Star, Send } from 'lucide-react';

const FeedbackSection = () => {
  const [rating, setRating] = useState(0);

  return (
    <div className="w-full min-h-screen bg-gray-50 p-6 md:p-12 space-y-12 font-sans">
      
      {/* 1. Discount Banner (Top) */}
      <div className="max-w-5xl mx-auto relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#ec4899] via-[#f97316] to-[#facc15] p-1 shadow-xl">
        <div className="flex flex-col md:flex-row items-center justify-between px-8 py-6 md:py-8 gap-6">
          <div className="flex items-center gap-5">
            {/* Gift Icon with Glassmorphism */}
            <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl border border-white/30">
              <Gift size={32} className="text-white" />
            </div>
            <div className="text-white text-center md:text-left">
              <p className="text-xs md:text-sm font-bold uppercase tracking-widest opacity-90 flex items-center gap-2">
                <span className="animate-pulse">✨</span> Exciting Offer Only on Monday
              </p>
              <h2 className="text-2xl md:text-4xl font-black tracking-tight">
                Get discount upto 10%
              </h2>
            </div>
          </div>
          
          <button className="bg-white text-[#f97316] px-8 py-3 rounded-full font-black uppercase tracking-tighter shadow-lg hover:scale-105 transition-transform active:scale-95 whitespace-nowrap">
            Shop Now
          </button>
        </div>
      </div>

      {/* 2. Rating Card (Center) */}
      <div className="max-w-md mx-auto bg-white rounded-[2.5rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-gray-50 text-center relative group">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-500 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
          Feedback
        </div>
        
        <h3 className="text-2xl font-black text-gray-800 mb-2">Rate Your Experience</h3>
        <p className="text-gray-500 text-sm font-medium mb-8">Your feedback helps us improve!</p>

        {/* Interactive Star Rating */}
        <div className="flex justify-center gap-2 mb-8">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => setRating(star)}
              className="transition-all duration-300 hover:scale-125"
            >
              <Star
                size={36}
                className={star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}
              />
            </button>
          ))}
        </div>

        {/* Input & Submit */}
        <div className="space-y-4">
          <input 
            type="tel" 
            placeholder="Enter your phone number"
            className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 px-6 focus:outline-none focus:ring-2 focus:ring-purple-400/50 focus:bg-white transition-all text-center font-medium"
          />
          
          <button className="w-full bg-gradient-to-r from-[#93c5fd] to-[#c084fc] text-white font-black py-4 rounded-2xl shadow-lg shadow-purple-200 hover:shadow-purple-300 transition-all active:scale-95 flex items-center justify-center gap-3">
            <Send size={18} />
            Submit Rating
          </button>
        </div>
      </div>

    </div>
  );
};

export default FeedbackSection;