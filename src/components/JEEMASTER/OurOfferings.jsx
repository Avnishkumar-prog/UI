import React from "react";
import { motion } from "framer-motion";
import { MonitorPlay, Target, BarChart3, Users, Zap, ArrowUpRight, Sparkles } from "lucide-react";

const offerings = [
  {
    icon: MonitorPlay,
    title: "Live Interactive Classes",
    desc: "Learn directly from IITians through engaging live sessions designed to boost your JEE preparation.",
    color: "from-blue-600 to-cyan-500",
    lightBg: "bg-blue-50/50",
    shadow: "shadow-blue-200/40",
  },
  {
    icon: Users,
    title: "Personalized Doubt Solving",
    desc: "One-on-one doubt clearing sessions to strengthen your weak areas and build confidence.",
    color: "from-violet-600 to-purple-500",
    lightBg: "bg-purple-50/50",
    shadow: "shadow-purple-200/40",
  },
  {
    icon: Target,
    title: "Structured Study Plans",
    desc: "Comprehensive study schedules with regular mock tests for guaranteed improvement.",
    color: "from-emerald-600 to-teal-500",
    lightBg: "bg-emerald-50/50",
    shadow: "shadow-emerald-200/40",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    desc: "Track your progress with detailed analytics and personalized progress reports.",
    color: "from-orange-600 to-amber-500",
    lightBg: "bg-orange-50/50",
    shadow: "shadow-orange-200/40",
  },
];

export default function OurOfferings() {
  return (
    <section className="relative py-24 md:py-36 bg-white overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-50 rounded-full blur-[120px] opacity-60" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-50 rounded-full blur-[120px] opacity-60" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
        
        {/* Header Section */}
        <header className="text-center mb-20 md:mb-28">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-slate-900 text-white mb-8 shadow-xl shadow-slate-200"
          >
            <Sparkles size={16} className="text-amber-400 fill-amber-400" />
            <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em]">Our Ecosystem</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-slate-900 leading-[0.95] tracking-tighter mb-8"
          >
            Built for those who <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Aim for the Top</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-500 text-lg md:text-xl max-w-2xl mx-auto font-medium"
          >
            A complete 360° preparation suite designed by IITians to ensure you don't just study, but excel.
          </motion.p>
        </header>

        {/* Offerings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {offerings.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative h-full"
              >
                <div className="relative h-full bg-white rounded-[40px] p-8 md:p-10 border border-slate-100 shadow-sm transition-all duration-500 group-hover:shadow-2xl group-hover:shadow-slate-200 group-hover:-translate-y-2 overflow-hidden">
                  
                  {/* Decorative Gradient Background (Visible on Hover) */}
                  <div className={`absolute -bottom-24 -right-24 w-48 h-48 rounded-full bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-2xl`} />

                  {/* Icon Box */}
                  <div className={`relative w-16 h-16 rounded-2xl flex items-center justify-center mb-10 transition-all duration-500 group-hover:scale-110`}>
                    <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${item.color} opacity-10 group-hover:opacity-20 transition-opacity`} />
                    <Icon size={32} className={`relative group-hover:rotate-12 transition-transform duration-500 bg-clip-text text-slate-800`} />
                    
                    {/* Tiny Floating Particle */}
                    <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full bg-gradient-to-br ${item.color} shadow-lg shadow-current opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  </div>

                  {/* Text Content */}
                  <div className="relative z-10">
                    <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight leading-tight group-hover:text-blue-600 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-500 leading-relaxed font-medium text-sm md:text-base opacity-80 group-hover:opacity-100 transition-opacity">
                      {item.desc}
                    </p>
                  </div>

                  {/* Learn More / Arrow (Appears on Hover) */}
                  <div className="mt-8 flex items-center gap-2 text-sm font-bold text-slate-400 group-hover:text-blue-600 transition-all duration-300">
                    <span className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all font-black">EXPLORE</span>
                    <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}