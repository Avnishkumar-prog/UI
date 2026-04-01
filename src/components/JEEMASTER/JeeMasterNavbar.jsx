import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, GraduationCap, ChevronRight, ArrowRight } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll lock jab mobile menu open ho
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMobileMenuOpen]);

  const navLinks = [
    { name: "Courses", href: "#" },
    { name: "Mentors", href: "#" },
    { name: "Test Series", href: "#" },
    { name: "Resources", href: "#" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        isScrolled || isMobileMenuOpen
          ? "py-3 bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 md:px-12 flex items-center justify-between">
        
        {/* Logo Section */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 group cursor-pointer z-[110]"
        >
          <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200 group-hover:rotate-6 transition-transform">
            <GraduationCap size={24} />
          </div>
          <span className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
            JEE<span className="text-blue-600">Master</span>
          </span>
        </motion.div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 lg:gap-10">
          {navLinks.map((link, index) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full" />
            </motion.a>
          ))}
        </div>

        {/* Action Buttons (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
          <button className="px-5 py-2.5 text-sm font-bold text-slate-700 hover:text-blue-600 transition-colors">
            Login
          </button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2.5 bg-slate-900 text-white rounded-full text-sm font-bold shadow-xl shadow-slate-200 hover:bg-blue-600 transition-all flex items-center gap-2"
          >
            Get Started <ChevronRight size={16} />
          </motion.button>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden z-[110]">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`p-2 rounded-xl transition-colors ${isMobileMenuOpen ? "bg-slate-100 text-slate-900" : "text-slate-900"}`}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

     {/* Mobile Menu Overlay */}
<AnimatePresence>
  {isMobileMenuOpen && (
    <motion.div
      initial={{ opacity: 0, x: "100%" }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      // FIX: bg-white aur high z-index add kiya hai
      className="fixed inset-0 bg-white z-[150] md:hidden flex flex-col h-screen w-full"
    >
      {/* 1. Mobile Menu Header (Branding + Close Button) */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white">
            <GraduationCap size={20} />
          </div>
          <span className="text-lg font-black text-slate-900 tracking-tight">
            JEE<span className="text-blue-600">Master</span>
          </span>
        </div>
        <button 
          onClick={() => setIsMobileMenuOpen(false)}
          className="p-2 bg-slate-100 rounded-full text-slate-600 hover:bg-red-50 hover:text-red-500 transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      {/* 2. Menu Links Area */}
      <div className="flex flex-col p-8 gap-8 overflow-y-auto">
        <div className="flex flex-col gap-6">
          <p className="text-[10px] font-bold text-blue-600 uppercase tracking-[0.2em] mb-2">Main Menu</p>
          {navLinks.map((link, idx) => (
            <motion.a 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              key={link.name} 
              href={link.href} 
              className="text-3xl font-black text-slate-900 flex items-center justify-between group active:text-blue-600"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
              <ArrowRight size={28} className="text-blue-600 opacity-50" />
            </motion.a>
          ))}
        </div>

        <div className="h-px bg-slate-100 w-full my-2" />

        {/* 3. Action Buttons */}
        <div className="flex flex-col gap-4">
          <button className="w-full py-4 rounded-2xl bg-slate-50 font-bold text-slate-900 text-lg border border-slate-100 active:scale-[0.98] transition-transform">
            Login to Account
          </button>
          <button className="w-full py-4 rounded-2xl bg-blue-600 font-bold text-white text-lg shadow-xl shadow-blue-100 flex items-center justify-center gap-2 active:scale-[0.98] transition-transform">
            Get Started Now <ChevronRight size={20} />
          </button>
        </div>

        {/* 4. Trust Badge (Matches your Hero Section) */}
        <div className="mt-4 p-5 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl border border-blue-100 flex items-center gap-4">
          <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm">
             <span className="font-bold text-lg">10k+</span>
          </div>
          <div>
            <p className="text-blue-900 font-bold text-sm">Trusted Aspirants</p>
            <p className="text-blue-600/70 text-xs font-medium">Join the community today</p>
          </div>
        </div>
      </div>

      {/* 5. Footer Text */}
      <div className="mt-auto p-8 text-center bg-slate-50/50">
        <p className="text-slate-400 text-xs font-medium">© 2026 JEE<span className="text-blue-600">Master</span>. Build for Success.</p>
      </div>
    </motion.div>
  )}
</AnimatePresence>
    </nav>
  );
}