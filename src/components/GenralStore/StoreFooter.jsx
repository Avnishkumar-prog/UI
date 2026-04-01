import React from 'react';
import { Phone, Mail, MapPin, Clock, Calendar } from 'lucide-react';

const StoreFooter = () => {
  return (
    <footer className="bg-[#0f172a] text-gray-400 py-12 px-6 font-sans border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-10">
          
          {/* Column 1: About Our Store */}
          <div className="space-y-4">
            <h3 className="text-[#facc15] text-lg font-bold tracking-tight">
              About Our Store
            </h3>
            <p className="text-sm leading-relaxed text-gray-300">
              All-in-One General Store is your friendly neighborhood shop offering 
              fresh fruits, vegetables, dairy, and daily essentials — all at unbeatable 
              prices. Grab it and eat it well and say <span className="text-[#facc15] italic">"Aaye haaye sawad he aagya..."</span>
            </p>
          </div>

          {/* Column 2: Contact Us */}
          <div className="space-y-4">
            <h3 className="text-[#facc15] text-lg font-bold tracking-tight">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm hover:text-white transition-colors cursor-pointer">
                <Phone size={18} className="text-[#3b82f6]" />
                <span>+91 9876543210</span>
              </li>
              <li className="flex items-center gap-3 text-sm hover:text-white transition-colors cursor-pointer">
                <Mail size={18} className="text-[#3b82f6]" />
                <span>support@allinone.store</span>
              </li>
              <li className="flex items-center gap-3 text-sm hover:text-white transition-colors cursor-pointer">
                <MapPin size={18} className="text-[#3b82f6]" />
                <span>B-1, Connaught Place, New Delhi</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Store Timings */}
          <div className="space-y-4">
            <h3 className="text-[#facc15] text-lg font-bold tracking-tight">
              Store Timings
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm">
                <Clock size={18} className="text-[#22c55e]" />
                <span>Mon–Sat: 8 AM – 9 PM</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Clock size={18} className="text-[#22c55e]" />
                <span>Sunday: 9 AM – 5 PM</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Calendar size={18} className="text-[#22c55e]" />
                <span>Open on all Holidays</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright Section */}
        <div className="pt-8 border-t border-gray-800 text-center">
          <p className="text-xs tracking-widest text-gray-500 uppercase font-medium">
            © 2026 All-in-One General Store. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default StoreFooter;