import React from 'react';
import { Apple, Salad, ShoppingBasket, Plus, ChevronRight, ChevronLeft } from 'lucide-react';
// Swiper Components aur Styles
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

const ProductCarousel = () => {
  const categoriesData = [
    {
      Icon: Apple,
      title: 'Fresh Fruits',
      color: 'rose',
      accent: 'bg-rose-500',
      light: 'bg-rose-50',
      border: 'border-rose-100',
      items: ['Banana', 'Mango', 'Orange', 'Strawberry', 'Coconut', 'Apple']
    },
    {
      Icon: Salad,
      title: 'Vegetables',
      color: 'emerald',
      accent: 'bg-emerald-500',
      light: 'bg-emerald-50',
      border: 'border-emerald-100',
      items: ['Carrot', 'Broccoli', 'Corn', 'Cucumber', 'Potato', 'Pumpkin']
    },
    {
      Icon: ShoppingBasket,
      title: 'Daily Essentials',
      color: 'violet',
      accent: 'bg-violet-500',
      light: 'bg-violet-50',
      border: 'border-violet-100',
      items: ['Milk', 'Cheese', 'Rice', 'Juice', 'Coffee', 'Tea']
    },
    // Adding extra items to demonstrate sliding
    {
        Icon: Apple,
        title: 'Organic Pickles',
        color: 'orange',
        accent: 'bg-orange-500',
        light: 'bg-orange-50',
        border: 'border-orange-100',
        items: ['Mango', 'Lemon', 'Chilli', 'Garlic', 'Mixed', 'Amla']
    }
  ];

  return (
    <section className="bg-slate-50 py-12 md:py-20 px-4 md:px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header with Navigation Arrows */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-10 gap-6">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-4 tracking-tight">Shop by Category</h2>
            <p className="text-slate-500 font-medium max-w-md">
              Fresh, organic, and handpicked just for you.
            </p>
          </div>
          
          {/* Custom Arrows */}
          <div className="flex gap-3 relative z-30">
            <button className="prev-btn h-12 w-12 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-300 shadow-sm">
              <ChevronLeft size={24} />
            </button>
            <button className="next-btn h-12 w-12 rounded-full border-2 border-slate-200 flex items-center justify-center text-slate-400 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all duration-300 shadow-sm">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={24}
          slidesPerView={1}
          navigation={{
            nextEl: '.next-btn',
            prevEl: '.prev-btn',
          }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
            stopOnLastSlide: false,
          }}
          breakpoints={{
            640: { slidesPerView: 1.5 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-12 !overflow-visible"
        >
          {categoriesData.map((category, idx) => (
            <SwiperSlide key={idx}>
              <div className={`group relative overflow-hidden bg-white rounded-[2.5rem] border-2 ${category.border} p-8 transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] h-full`}>
                
                {/* Background Glow */}
                <div className={`absolute -right-10 -top-10 h-32 w-32 rounded-full ${category.accent} opacity-[0.03] group-hover:scale-[3] transition-transform duration-700`} />

                {/* Card Top Section */}
                <div className="flex items-center justify-between mb-8 relative z-10">
                  <div className={`p-4 rounded-2xl ${category.accent} text-white shadow-lg transform group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                    <category.Icon size={28} strokeWidth={2.5} />
                  </div>
                  <button className="h-10 w-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-colors duration-300">
                    <Plus size={20} />
                  </button>
                </div>

                <div className="mb-6 relative z-10">
                  <h3 className="text-2xl font-extrabold text-slate-800">{category.title}</h3>
                  <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    {category.items.length} Items Available
                  </span>
                </div>

                {/* Items Pill List */}
                <div className="flex flex-wrap gap-2 mb-8 relative z-10">
                  {category.items.map((item, iIdx) => (
                    <span key={iIdx} className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${category.light} text-slate-700 border border-transparent`}>
                      {item}
                    </span>
                  ))}
                </div>

                <div className="pt-6 border-t border-slate-100 flex items-center justify-between relative z-10 mt-auto">
                  <span className="text-sm font-bold text-slate-800">View All</span>
                  <ChevronRight size={18} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default ProductCarousel;