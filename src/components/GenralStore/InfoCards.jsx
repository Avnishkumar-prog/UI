import React from 'react';
import { MapPin, Heart, ShieldCheck, ArrowUpRight } from 'lucide-react';
// Swiper Components
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

const InfoCards = () => {
  const cardsData = [
    {
      Icon: MapPin,
      accent: 'emerald',
      title: 'Our Location',
      lines: ['B-1, Near Connaught Place', 'Central Place, New Delhi'],
      gradient: 'from-emerald-500/20 to-teal-500/5',
      iconColor: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
      hoverIcon: 'group-hover:bg-emerald-600'
    },
    {
      Icon: Heart,
      accent: 'rose',
      title: "Happy to Serve",
      lines: ['Fresh Fruits & Vegetables', 'Daily Organic Essentials'],
      gradient: 'from-rose-500/20 to-orange-500/5',
      iconColor: 'text-rose-600',
      bgColor: 'bg-rose-50',
      hoverIcon: 'group-hover:bg-rose-600'
    },
    {
      Icon: ShieldCheck,
      accent: 'indigo',
      title: 'Why Choose Us',
      lines: ['Best Quality Products', 'Unbeatable Local Prices'],
      gradient: 'from-indigo-500/20 to-purple-500/5',
      iconColor: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
      hoverIcon: 'group-hover:bg-indigo-600'
    }
  ];

  return (
    <section className="py-12 md:py-20 px-6 bg-transparent relative z-30">
      <div className="max-w-6xl mx-auto">
        
        {/* Desktop View: Grid | Mobile View: Slider */}
        <div className="hidden md:grid grid-cols-3 gap-8">
          {cardsData.map((card, idx) => (
            <Card key={idx} card={card} />
          ))}
        </div>

        <div className="md:hidden">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={20}
            slidesPerView={1.1}
            centeredSlides={true}
            loop={true}
            autoplay={{ delay: 4000 }}
            pagination={{ clickable: true }}
            className="pb-12"
          >
            {cardsData.map((card, idx) => (
              <SwiperSlide key={idx}>
                <Card card={card} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
};

// Internal Card Component for cleaner code
const Card = ({ card }) => (
  <div className="group relative flex flex-col items-center text-center p-10 rounded-[3rem] bg-white border border-slate-100 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.05)] transition-all duration-500 hover:shadow-[0_30px_70px_rgba(0,0,0,0.1)] hover:-translate-y-3 overflow-hidden h-full">
    
    {/* Background Gradient on Hover */}
    <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

    {/* Icon Section */}
    <div className="relative z-10 mb-8">
      <div className={`p-6 rounded-[2rem] transition-all duration-500 shadow-sm transform group-hover:rotate-[15deg] group-hover:scale-110 ${card.bgColor} ${card.iconColor} group-hover:text-white ${card.hoverIcon}`}>
        <card.Icon size={36} strokeWidth={2} />
      </div>
    </div>

    {/* Text Content */}
    <div className="relative z-10 space-y-4">
      <h3 className="text-2xl font-black text-slate-800 tracking-tight">
        {card.title}
      </h3>
      <div className="text-base font-medium text-slate-500 leading-relaxed">
        {card.lines.map((line, lIdx) => (
          <p key={lIdx}>{line}</p>
        ))}
      </div>
    </div>

    {/* Action Link */}
    <div className="relative z-10 mt-8 flex items-center gap-2 text-slate-400 group-hover:text-slate-900 transition-colors duration-300">
      <span className="text-xs font-black uppercase tracking-[0.2em]">Locate</span>
      <ArrowUpRight size={16} className="transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
    </div>

    {/* Decorative Elements */}
    <div className="absolute -top-16 -right-16 w-32 h-32 bg-slate-50/50 rounded-full group-hover:scale-150 transition-transform duration-700 pointer-events-none" />
  </div>
);

export default InfoCards;