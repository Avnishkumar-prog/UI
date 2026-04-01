import React from 'react';

const DhabaFooter = () => {
  return (
    <footer className="bg-[#1a161f] text-gray-300 py-12 px-6 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Top Section: Brand Name & Tagline */}
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 tracking-wide">
            Dhaba Restaurant
          </h2>
          <p className="text-sm md:text-base text-gray-400 italic">
            Where tradition meets taste
          </p>
        </div>

        {/* Middle Section: Links/Info Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center border-b border-gray-800 pb-10">
          
          {/* Location Column */}
          <div className="space-y-3">
            <h3 className="text-white font-semibold uppercase tracking-widest text-sm mb-4">
              Location
            </h3>
            <p className="text-sm leading-relaxed">
              Highway 1, Punjab <br />
              Open 24/7
            </p>
          </div>

          {/* Contact Column */}
          <div className="space-y-3">
            <h3 className="text-white font-semibold uppercase tracking-widest text-sm mb-4">
              Contact
            </h3>
            <p className="text-sm leading-relaxed">
              +91 98765-43210 <br />
              <a href="mailto:dhaba@restaurant.com" className="hover:text-orange-400 transition-colors">
                dhaba@restaurant.com
              </a>
            </p>
          </div>

          {/* Special Column */}
          <div className="space-y-3">
            <h3 className="text-white font-semibold uppercase tracking-widest text-sm mb-4">
              Special
            </h3>
            <p className="text-sm leading-relaxed">
              Free home delivery <br />
              within 5km radius
            </p>
          </div>

        </div>

        {/* Bottom Section: Copyright */}
        <div className="text-center mt-8 text-xs text-gray-500 tracking-tight">
          <p>
            © 2026 Dhaba Restaurant. Made with <span className="text-red-500 animate-pulse inline-block">❤️</span> for food lovers.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default DhabaFooter;