import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom"; 
import { Book, Code, Store, ArrowRight, Sparkles, Layout } from "lucide-react";

const tasks = [
  {
    title: "JEE Master",
    category: "EdTech Platform",
    path: "/jeemaster",
    desc: "Interactive learning platform for JEE preparation with real-time mentoring and advanced analytics.",
    icon: Book,
    color: "from-[#4F46E5] to-[#06B6D4]", // Indigo to Cyan
    shadow: "shadow-indigo-500/20",
  },
  {
    title: "Dhaba Resto",
    category: "Food & Hospitality",
    path: "/dhaba",
    desc: "A full-stack restaurant ecosystem featuring smart menus and automated registration systems.",
    icon: Code,
    color: "from-[#F43F5E] to-[#FB923C]", // Rose to Orange
    shadow: "shadow-rose-500/20",
  },
  {
    title: "General Store",
    category: "E-commerce",
    path: "/store",
    desc: "Modern digital storefront optimized for daily essentials, fruits, and organic vegetables.",
    icon: Store,
    color: "from-[#10B981] to-[#3B82F6]", // Emerald to Blue
    shadow: "shadow-emerald-500/20",
  },
];

export default function Portfolio() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#F8FAFC] relative overflow-x-hidden selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Dynamic Background Orbs - Better Color Mix */}
      <div className="absolute top-[-10%] left-[-5%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-indigo-200/20 rounded-full blur-[80px] md:blur-[120px] -z-10 animate-pulse" />
      <div className="absolute top-[20%] right-[-5%] w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-blue-100/30 rounded-full blur-[80px] md:blur-[100px] -z-10" />

      <div className="max-w-7xl mx-auto px-5 md:px-12 py-12 md:py-24 relative z-10">
        
        {/* Header Section */}
        <header className="text-center mb-16 md:mb-32">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-slate-200/50 mb-8"
          >
            <Sparkles size={14} className="text-indigo-500" />
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Available for Internships</span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            {/* Fluid Typography to prevent overlapping on mobile */}
            <h1 className="text-[13vw] md:text-[8rem] lg:text-[9.5rem] font-black text-[#1E293B] tracking-[-0.04em] leading-[0.9] md:leading-[0.8] mb-8">
              Design. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500">Develop.</span> <br /> 
              Deliver.
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-slate-500 text-base md:text-xl lg:text-2xl max-w-2xl mx-auto font-medium tracking-tight leading-relaxed px-4"
          >
            Building high-performance interfaces with React.js & Tailwind CSS.
          </motion.p>
        </header>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {tasks.map((task, index) => {
            const Icon = task.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => navigate(task.path)}
                className="group cursor-pointer relative bg-white/70 backdrop-blur-xl rounded-[32px] md:rounded-[48px] border border-white shadow-[0_20px_50px_rgba(0,0,0,0.02)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.06)] transition-all duration-500 p-8 md:p-10 flex flex-col h-full"
              >
                {/* Mobile Friendly Icon Box */}
                <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl md:rounded-[28px] flex items-center justify-center mb-8 bg-gradient-to-br ${task.color} text-white shadow-lg ${task.shadow} transform group-hover:rotate-6 transition-all duration-500`}>
                  <Icon size={28} strokeWidth={2} />
                </div>

                {/* Content Area */}
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-4">
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${task.color}`} />
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">{task.category}</span>
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-[#1E293B] mb-4 tracking-tight group-hover:text-indigo-600 transition-colors">
                    {task.title}
                  </h2>
                  <p className="text-slate-500 leading-relaxed text-sm md:text-base font-medium opacity-80 group-hover:opacity-100">
                    {task.desc}
                  </p>
                </div>

                {/* Refined Footer Button */}
                <div className="mt-10 flex items-center justify-between border-t border-slate-100 pt-6">
                    <span className="text-xs font-black uppercase tracking-widest text-slate-900 group-hover:translate-x-1 transition-transform">View Project</span>
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-500 shadow-sm">
                        <ArrowRight size={18} className="transform -rotate-45 group-hover:rotate-0 transition-transform" />
                    </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Improved Footer */}
        <footer className="mt-24 md:mt-40 text-center border-t border-slate-200/50 pt-10">
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.5em]">
                {new Date().getFullYear()} Avnish Kumar • Frontend Developer
            </p>
        </footer>
      </div>
    </div>
  );
}