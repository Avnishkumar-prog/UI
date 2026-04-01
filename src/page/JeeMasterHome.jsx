import React, { useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

// Path thik kar diya hai: ../ ka matlab page folder se bahar nikal kar components mein jaana
import JeeMasterNavbar from "../components/JEEMASTER/JeeMasterNavbar";
import HeroSection from "../components/JEEMASTER/HeroSection";
import OurOfferings from "../components/JEEMASTER/OurOfferings";
import HallofFame from "../components/JEEMASTER/HallofFame";
import WhyChooseUs from "../components/JEEMASTER/WhyChooseUs";
import JEEMasterFooter from "../components/JEEMASTER/JEEMasterFooter";

export default function JEEMaster() {
  // Smooth Progress Bar logic
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Scroll to top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Animation wrapper for sections
  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.8, ease: "easeOut" } 
    }
  };

  return (
    <div className="relative bg-[#fcfdff] font-sans selection:bg-blue-100 selection:text-blue-600">
      
      {/* 1. Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-600 origin-left z-[110]"
        style={{ scaleX }}
      />

      {/* 2. Navbar */}
      <JeeMasterNavbar />

      {/* 3. Hero Section */}
      <HeroSection />

      {/* 4. Our Offerings */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-150px" }}
        variants={sectionVariants}
      >
        <OurOfferings />
      </motion.section>

      {/* 5. Hall Of Fame */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-150px" }}
        variants={sectionVariants}
      >
        <HallofFame />
      </motion.section>

      {/* 6. Why Choose Us */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-150px" }}
        variants={sectionVariants}
      >
        <WhyChooseUs />
      </motion.section>

      {/* 7. Footer */}
      <JEEMasterFooter />

    </div>
  );
}