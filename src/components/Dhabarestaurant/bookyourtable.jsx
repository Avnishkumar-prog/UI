import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Users, Utensils } from 'lucide-react';

const BookYourTable = () => {
  // Industry Standard: Form state management
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    date: '',
    guests: '2 People'
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Booking Data:", formData);
    alert("Table Booked Successfully! Check console for data.");
  };

  return (
    <div className="w-full min-h-screen bg-[#121212] flex items-center justify-center p-4 md:p-12 overflow-hidden relative">
      
      {/* Background Decorative Elements (Industry UI touch) */}
      <div className="absolute top-[-10%] left-[-10%] w-72 h-72 bg-orange-600/20 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-red-600/10 rounded-full blur-[150px]"></div>

      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* Left Side: Offers & Branding (Compact & Sharp) */}
        <div className="lg:col-span-4 flex flex-col items-center lg:items-start space-y-6">
          <div className="relative group">
            <div className="absolute inset-0 bg-orange-500 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-full border-2 border-dashed border-orange-500/50 flex flex-col items-center justify-center text-center p-8 bg-black/40 backdrop-blur-md">
              <div className="bg-orange-500 text-black text-xs font-black px-3 py-1 rounded-full mb-4 uppercase tracking-widest">
                Special Offer
              </div>
              <h3 className="text-white text-4xl font-black leading-none mb-1">30% OFF</h3>
              <p className="text-gray-400 text-sm font-medium uppercase tracking-tighter mb-4">On Family Meals</p>
              <div className="h-px w-12 bg-orange-500 mb-4"></div>
              <p className="text-gray-500 text-xs italic">"Asli Dhaba Swad, Ab Naye Andaaz Mein"</p>
            </div>
          </div>

          <div className="hidden lg:block space-y-2 text-left pl-4 border-l-2 border-orange-500/30">
            <p className="text-white font-bold">Why Book Online?</p>
            <p className="text-gray-500 text-xs">No waiting time • Guaranteed seating • Instant confirmation</p>
          </div>
        </div>

        {/* Right Side: Professional Form */}
        <div className="lg:col-span-8 bg-[#1c1c1c] border border-white/5 rounded-[2rem] p-6 md:p-12 shadow-2xl">
          <div className="mb-10">
            <h2 className="text-3xl md:text-4xl font-black text-white mb-2">Book Your Table</h2>
            <p className="text-gray-500 font-medium text-sm md:text-base">Experience the authentic taste of Punjab.</p>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Full Name */}
            <div className="relative group">
              <label className="text-[10px] uppercase tracking-widest text-orange-500 font-bold mb-1 ml-1 block">Full Name</label>
              <div className="relative">
                <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500 transition-colors" />
                <input 
                  type="text" 
                  name="fullName"
                  required
                  placeholder="e.g. Rahul Kumar" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-orange-500/50 focus:bg-white/[0.08] transition-all" 
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="relative group">
              <label className="text-[10px] uppercase tracking-widest text-orange-500 font-bold mb-1 ml-1 block">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500 transition-colors" />
                <input 
                  type="email" 
                  name="email"
                  required
                  placeholder="rahul@example.com" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-orange-500/50 focus:bg-white/[0.08] transition-all" 
                />
              </div>
            </div>

            {/* Phone Number */}
            <div className="relative group">
              <label className="text-[10px] uppercase tracking-widest text-orange-500 font-bold mb-1 ml-1 block">Phone Number</label>
              <div className="relative">
                <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500 transition-colors" />
                <input 
                  type="tel" 
                  name="phone"
                  required
                  placeholder="+91 XXXXX XXXXX" 
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-orange-500/50 focus:bg-white/[0.08] transition-all" 
                />
              </div>
            </div>

            {/* Date Picker */}
            <div className="relative group">
              <label className="text-[10px] uppercase tracking-widest text-orange-500 font-bold mb-1 ml-1 block">Reservation Date</label>
              <div className="relative">
                <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500 transition-colors" />
                <input 
                  type="date" 
                  name="date"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-orange-500/50 focus:bg-white/[0.08] transition-all [color-scheme:dark]" 
                />
              </div>
            </div>

            {/* Number of Guests */}
            <div className="relative group md:col-span-2">
              <label className="text-[10px] uppercase tracking-widest text-orange-500 font-bold mb-1 ml-1 block">Select Party Size</label>
              <div className="relative">
                <Users size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 group-focus-within:text-orange-500 transition-colors" />
                <select 
                  name="guests"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-orange-500/50 transition-all appearance-none"
                >
                  <option className="bg-[#1c1c1c]">2 People</option>
                  <option className="bg-[#1c1c1c]">4 People</option>
                  <option className="bg-[#1c1c1c]">6+ People (Family)</option>
                  <option className="bg-[#1c1c1c]">Corporate Event (15+)</option>
                </select>
              </div>
            </div>

            {/* Submit Button */}
            <div className="md:col-span-2 pt-4">
              <button 
                type="submit"
                className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black uppercase tracking-widest py-5 rounded-2xl shadow-[0_10px_20px_rgba(234,88,12,0.3)] transition-all active:scale-95 flex items-center justify-center gap-3 group"
              >
                Confirm Reservation
                <Utensils size={20} className="group-hover:rotate-12 transition-transform" />
              </button>
            </div>
          </form>

          {/* Quick Menu Access */}
          <div className="mt-8 pt-8 border-t border-white/5 flex justify-center">
            <button className="text-gray-500 hover:text-white text-sm font-bold flex items-center gap-2 transition-colors">
              <span>Looking for food?</span>
              <span className="text-orange-500 underline underline-offset-4 cursor-pointer hover:text-orange-400">View Our Full Menu</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookYourTable;