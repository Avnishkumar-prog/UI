import React, { useState, useEffect, useRef } from "react";
import { motion, useInView, animate } from "framer-motion";
import { ArrowRight, Play, Users, Award, Star, CheckCircle, Zap, Target, Sparkles } from "lucide-react";

// --- Counting Logic Component ---
const Counter = ({ value, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, parseInt(value), {
        duration: 2.5,
        onUpdate: (latest) => setCount(Math.floor(latest)),
        ease: "easeOut",
      });
      return () => controls.stop();
    }
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
};

const HeroSection = () => {
  // Animation Variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  return (
    <section className="relative min-h-screen pt-28 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-[#fafbfe]">
      {/* Background Enhancements */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px]"></div>
        
        {/* Animated Glowing Blobs */}
        <motion.div 
          animate={{ x: [0, 50, 0], y: [0, -50, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-blue-400/20 rounded-full blur-[120px]" 
        />
        <motion.div 
          animate={{ x: [0, -60, 0], y: [0, 40, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-[-5%] right-[-5%] w-[500px] h-[500px] bg-indigo-400/20 rounded-full blur-[120px]" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-5 lg:px-8 relative z-10">
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="text-center"
        >
          {/* Trust Badge */}
          <motion.div 
            variants={fadeInUp}
            className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white border border-blue-100 shadow-xl shadow-blue-500/5 mb-8"
          >
            <div className="flex -space-x-2">
               {[1,2,3].map(i => (
                 <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i+10}`} alt="user" />
                 </div>
               ))}
            </div>
            <span className="text-[10px] md:text-xs font-black text-slate-800 tracking-widest uppercase">
              Trusted by <span className="text-blue-600">10,000+</span> JEE Aspirants
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1 
            variants={fadeInUp}
            className="text-6xl sm:text-7xl md:text-9xl font-black text-slate-900 leading-[0.9] tracking-tighter mb-8"
          >
            Master the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600">
              IIT Dream
            </span>
          </motion.h1>

          {/* Subtext */}
          <motion.p 
            variants={fadeInUp}
            className="max-w-2xl mx-auto text-slate-500 text-lg md:text-xl font-medium leading-relaxed mb-12 px-4"
          >
            Join India's most structured JEE preparation platform. Personalized mentorship 
            from top IITians that guarantees your seat in the premier institutes.
          </motion.p>

          {/* CTAs */}
          <motion.div 
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-24"
          >
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-10 py-5 bg-slate-900 text-white rounded-[20px] font-bold flex items-center justify-center gap-3 shadow-2xl shadow-slate-900/20 transition-all"
            >
              Get Started for Free <ArrowRight size={20} />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: "#fff" }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-10 py-5 bg-white/50 backdrop-blur-sm border border-slate-200 text-slate-700 rounded-[20px] font-bold flex items-center justify-center gap-3 hover:shadow-xl transition-all"
            >
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-200">
                <Play size={12} className="text-white fill-white ml-0.5" />
              </div>
              Watch Demo
            </motion.button>
          </motion.div>

          {/* Stats Section with Counting Effect */}
          <motion.div 
            variants={fadeInUp}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 max-w-5xl mx-auto"
          >
            {[
              { label: "IIT Selections", value: "500", suffix: "+", icon: Award, color: "text-blue-600" },
              { label: "Expert Mentors", value: "50", suffix: "+", icon: Users, color: "text-indigo-600" },
              { label: "Success Rate", value: "98", suffix: "%", icon: Target, color: "text-emerald-600" },
              { label: "Study Hours", value: "10", suffix: "k+", icon: Sparkles, color: "text-amber-600" },
            ].map((stat, i) => (
              <div 
                key={i} 
                className="relative bg-white/40 backdrop-blur-md p-6 rounded-[32px] border border-white shadow-xl shadow-blue-100/20 flex flex-col items-center group overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-slate-50 rounded-bl-[40px] -z-10 group-hover:bg-blue-50 transition-colors" />
                <stat.icon size={20} className={`${stat.color} mb-4`} />
                <div className="text-3xl md:text-4xl font-black text-slate-900 mb-1">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Floating UI Elements for Desktop */}
      <div className="hidden xl:block">
        <motion.div 
          animate={{ y: [0, -20, 0], rotate: [0, 2, 0] }} 
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-[30%] left-[8%] p-5 bg-white rounded-3xl shadow-2xl border border-slate-100 flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
            <CheckCircle size={24} />
          </div>
          <div className="pr-4">
            <p className="text-[10px] font-black text-slate-400 uppercase">Live Now</p>
            <p className="text-sm font-black text-slate-800">Advanced Calculus</p>
          </div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 20, 0], rotate: [0, -2, 0] }} 
          transition={{ duration: 6, repeat: Infinity, delay: 0.5 }}
          className="absolute bottom-[30%] right-[8%] p-5 bg-slate-900 rounded-3xl shadow-2xl border border-slate-800 flex items-center gap-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center text-white">
            <Zap size={24} fill="white" />
          </div>
          <div className="pr-4">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Doubt Support</p>
            <p className="text-sm font-black text-white">Response in &lt; 5m</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;