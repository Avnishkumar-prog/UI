import React from "react";
import { motion } from "framer-motion";
import { BookOpen, CheckCircle, MessageSquare, Video, CreditCard, Users, Rocket, Zap, Star, ShieldCheck } from "lucide-react";

const features = [
  { icon: BookOpen, title: "Study Material", color: "text-blue-600", bg: "bg-blue-50", desc: "Handcrafted by top IITians" },
  { icon: CheckCircle, title: "Practice Tests", color: "text-indigo-600", bg: "bg-indigo-50", desc: "Real-time exam simulation" },
  { icon: MessageSquare, title: "Doubt Mentors", color: "text-sky-600", bg: "bg-sky-50", desc: "Instant solution 24/7" },
  { icon: Video, title: "Video Lectures", color: "text-blue-500", bg: "bg-blue-50", desc: "HD quality conceptual videos" },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* Background Subtle Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50/50 -skew-x-12 translate-x-1/3 -z-10" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 mb-8 shadow-sm">
              <ShieldCheck size={16} />
              <span className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em]">The JEE Master Advantage</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-black text-slate-900 mb-8 leading-[0.95] tracking-tight">
              The Best Place for Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Dream Career</span>
            </h2>
            
            <p className="text-slate-500 text-lg md:text-xl mb-12 leading-relaxed max-w-xl font-medium">
              We don't just teach; we mentor. Our ecosystem is designed to transform 
              average students into top rankers through relentless support.
            </p>

            {/* Features Grid - Interactive Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
              {features.map((feature, idx) => (
                <motion.div 
                  key={idx} 
                  whileHover={{ scale: 1.02, backgroundColor: "#fff" }}
                  className="flex flex-col gap-3 p-6 rounded-[24px] bg-slate-50 border border-slate-100 hover:shadow-xl hover:shadow-blue-100/50 transition-all duration-300 group"
                >
                  <div className={`w-12 h-12 rounded-2xl ${feature.bg} flex items-center justify-center ${feature.color} group-hover:scale-110 transition-transform`}>
                    <feature.icon size={24} />
                  </div>
                  <div>
                    <h4 className="font-black text-slate-800 text-lg mb-1">{feature.title}</h4>
                    <p className="text-slate-400 text-xs font-medium">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 30px -10px rgb(37 99 235 / 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="group px-10 py-5 bg-slate-900 text-white rounded-2xl font-bold flex items-center gap-3 transition-all"
            >
              <Rocket size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /> 
              Claim Your Free Trial
            </motion.button>
          </motion.div>

          {/* Right Visual Column - "The Success Card" */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative lg:pl-10"
          >
            {/* Decorative Floating Icon 1 */}
            <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-10 -left-10 z-20 bg-white p-4 rounded-2xl shadow-2xl border border-slate-100 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-400 rounded-full flex items-center justify-center text-white">
                  <Star size={20} fill="currentColor" />
                </div>
                <div>
                  <p className="text-xs font-black text-slate-900">4.9/5 Rating</p>
                  <p className="text-[10px] text-slate-400 font-bold">Trusted by parents</p>
                </div>
              </div>
            </motion.div>

            {/* Main Visual Card */}
            <div className="relative group">
              {/* Outer Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[48px] blur-2xl opacity-10 group-hover:opacity-20 transition-opacity" />
              
              <div className="relative bg-white rounded-[48px] p-10 md:p-14 border border-slate-100 shadow-2xl text-center overflow-hidden">
                {/* Modern Abstract Pattern in Background */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-indigo-600 to-purple-500" />
                
                <div className="w-24 h-24 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-10 relative">
                    <Zap size={40} className="text-blue-600 fill-blue-600" />
                    <motion.div 
                      animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 border-2 border-blue-200 rounded-full" 
                    />
                </div>

                <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-6 leading-tight tracking-tight">
                  "Dreams don't work <br/> unless <span className="text-blue-600">You Do!</span>"
                </h3>
                
                <p className="text-slate-500 font-semibold mb-12 text-lg italic">
                  Join us and turn your IIT dream into reality with dedicated guidance.
                </p>

                {/* Stats Row with divider */}
                <div className="grid grid-cols-3 gap-6 pt-10 border-t border-slate-100">
                  <div className="space-y-1">
                    <p className="text-3xl font-black text-slate-900">5k+</p>
                    <p className="text-[9px] uppercase font-black text-blue-600 tracking-widest">Videos</p>
                  </div>
                  <div className="space-y-1 border-x border-slate-100">
                    <p className="text-3xl font-black text-slate-900">1k+</p>
                    <p className="text-[9px] uppercase font-black text-blue-600 tracking-widest">Tests</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-3xl font-black text-slate-900">24/7</p>
                    <p className="text-[9px] uppercase font-black text-blue-600 tracking-widest">Help</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Floating Icon 2 (Right Bottom) */}
            <motion.div 
              animate={{ x: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-6 -right-6 z-20 bg-slate-900 text-white p-5 rounded-3xl shadow-2xl hidden md:block"
            >
              <div className="flex items-center gap-3">
                <Users size={20} className="text-blue-400" />
                <span className="text-sm font-bold">100+ IITian Mentors</span>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}