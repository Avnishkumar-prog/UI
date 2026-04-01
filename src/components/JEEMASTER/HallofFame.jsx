import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, animate } from "framer-motion";
import { Trophy, Star, Medal, GraduationCap, TrendingUp } from "lucide-react";

// Counting Animation Component
const Counter = ({ value }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration: 2,
        onUpdate: (latest) => setCount(Math.floor(latest)),
        ease: "easeOut",
      });
      return () => controls.stop();
    }
  }, [isInView, value]);

  return <span ref={ref}>{count}</span>;
};

const students = [
  { name: "Alok", score: 203, total: 300, college: "IIT Delhi", initial: "A", rank: "AIR 452" },
  { name: "Vishal", score: 244, total: 300, college: "IIT Bombay", initial: "V", rank: "AIR 128" },
  { name: "Amrendra", score: 215, total: 300, college: "IIT Kanpur", initial: "A", rank: "AIR 312" },
  { name: "Aditya", score: 286, total: 300, college: "IIT Madras", initial: "A", featured: true, rank: "AIR 12" },
];

export default function HallOfFame() {
  return (
    <section className="relative py-24 bg-[#fcfdff] overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10">
        <div className="absolute top-20 left-[10%] w-64 h-64 bg-blue-100/40 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 right-[10%] w-64 h-64 bg-indigo-100/40 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Header Section */}
        <header className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-amber-50 border border-amber-100/50 text-amber-600 mb-6 shadow-sm"
          >
            <Trophy size={18} className="fill-amber-500/20" />
            <span className="text-xs font-black uppercase tracking-[0.2em]">Wall of Excellence</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-slate-900 mb-6 leading-tight"
          >
            Our Top Performers in <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
              JEE Advanced 2025
            </span>
          </motion.h2>
          <p className="text-slate-500 font-medium max-w-2xl mx-auto text-lg">
            Turning dreams into reality. Meet the champions who cracked India's toughest exam with JEE Master.
          </p>
        </header>

        {/* Students Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {students.map((student, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ y: -12 }}
              className={`relative bg-white rounded-[40px] p-8 border border-slate-100 shadow-2xl shadow-blue-100/20 text-center flex flex-col items-center group transition-all duration-500 ${
                student.featured ? "ring-2 ring-blue-600 ring-offset-4 ring-offset-white" : ""
              }`}
            >
              {/* Rank Badge */}
              <div className="absolute top-6 left-6 flex items-center gap-1 px-3 py-1 rounded-full bg-slate-900 text-white text-[10px] font-bold tracking-widest uppercase">
                <TrendingUp size={12} className="text-emerald-400" />
                {student.rank}
              </div>

              {/* Featured Star Badge */}
              {student.featured && (
                <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-tr from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-amber-200 border-4 border-white rotate-12 group-hover:rotate-0 transition-transform">
                  <Star size={24} fill="currentColor" />
                </div>
              )}

              {/* Profile Avatar with Animation */}
              <div className="relative mb-8">
                <div className="w-28 h-28 rounded-[35%] bg-gradient-to-tr from-blue-600 to-indigo-700 flex items-center justify-center text-white text-4xl font-black shadow-xl shadow-blue-200/50 group-hover:rotate-[10deg] transition-transform duration-500">
                  {student.initial}
                </div>
                <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md text-blue-600 border border-slate-50 group-hover:scale-110 transition-transform">
                  <GraduationCap size={20} />
                </div>
              </div>

              {/* Student Details */}
              <h3 className="text-2xl font-black text-slate-800 mb-1 group-hover:text-blue-600 transition-colors">
                {student.name}
              </h3>
              
              {/* Counter Animation for Score */}
              <div className="flex items-baseline gap-1 text-slate-900 mb-4">
                <div className="text-3xl font-black text-blue-600">
                  <Counter value={student.score} />
                </div>
                <span className="text-slate-400 font-bold text-lg">/{student.total}</span>
              </div>

              {/* College & Badge */}
              <div className="w-full pt-6 mt-auto border-t border-slate-50 flex flex-col gap-3">
                <div className="flex items-center justify-center gap-2 px-4 py-2 rounded-2xl bg-emerald-50 text-emerald-700 text-xs font-black border border-emerald-100">
                  <Medal size={14} />
                  {student.college}
                </div>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Selected in Round 1</p>
              </div>

              {/* Decorative Corner */}
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-blue-50/50 rounded-tl-[80px] -z-10 group-hover:bg-blue-100/50 transition-colors" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}