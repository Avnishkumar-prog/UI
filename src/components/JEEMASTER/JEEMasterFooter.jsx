import React from "react";
import { GraduationCap, Mail, Phone, ArrowRight, Heart, Send } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#020617] text-slate-400 pt-20 pb-10 overflow-hidden border-t border-slate-900">
      {/* Background Subtle Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
      <div className="absolute -top-24 left-1/4 w-64 h-64 bg-blue-600/5 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
          
          {/* Brand Section */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 group">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-900/20">
                <GraduationCap size={28} />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">
                JEE<span className="text-blue-500">Master</span>
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed font-medium max-w-sm">
              Empowering the next generation of engineers with world-class mentorship and a results-driven curriculum.
            </p>
          </div>

          {/* Quick Contact Section */}
          <div className="space-y-8">
            <h3 className="text-white text-xs font-bold tracking-[0.2em] uppercase opacity-50">Contact Support</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-blue-500 border border-slate-800">
                  <Mail size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-black text-slate-600">Email</span>
                  <span className="text-white text-sm hover:text-blue-400 transition-colors cursor-pointer">contact@jeemaster.com</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-blue-500 border border-slate-800">
                  <Phone size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase font-black text-slate-600">Call Us</span>
                  <span className="text-white text-sm hover:text-blue-400 transition-colors cursor-pointer">+91 98765 43210</span>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="space-y-8">
            <h3 className="text-white text-xs font-bold tracking-[0.2em] uppercase opacity-50">Join Newsletter</h3>
            <div className="relative group">
              <input 
                type="email" 
                placeholder="Your email address"
                className="w-full bg-slate-900/50 border border-slate-800 rounded-2xl py-4 px-5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all placeholder:text-slate-600"
              />
              <button className="absolute right-2 top-2 bottom-2 px-4 bg-blue-600 text-white rounded-xl hover:bg-blue-500 transition-all flex items-center gap-2 font-bold text-xs">
                JOIN <Send size={14} />
              </button>
            </div>
            <p className="text-[11px] text-slate-500 italic">
              * Get the latest JEE strategy guides and updates directly in your inbox.
            </p>
          </div>

        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent w-full mb-10" />

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-8">
            <p className="text-slate-500 text-[10px] font-bold tracking-widest uppercase">
              © {currentYear} JEEMaster. ALL RIGHTS RESERVED.
            </p>
            <div className="flex items-center gap-6 text-[10px] font-black tracking-widest">
              <a href="#" className="hover:text-blue-500 transition-colors">PRIVACY POLICY</a>
              <a href="#" className="hover:text-blue-500 transition-colors">TERMS OF SERVICE</a>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 tracking-widest border border-slate-800 px-4 py-2 rounded-full bg-slate-900/30">
            MADE WITH <Heart size={12} className="text-red-600 fill-red-600 animate-pulse" /> FOR FUTURE IITIANS
          </div>
        </div>

      </div>
    </footer>
  );
}