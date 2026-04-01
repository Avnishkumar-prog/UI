import React from 'react';
// Components imports (Paths apne folder structure ke hisab se check kar lena)
import StoreHeader from '../components/GenralStore/StoreHeader';
import InfoCards from '../components/GenralStore/InfoCards';
import ProductCards from '../components/GenralStore/ProductCards';
import PremiumDiscountBanner from '../components/GenralStore/PremiumDiscountBanner'; // Naya Banner
import PremiumRatingCard from '../components/GenralStore/PremiumRatingCard'; // Naya Rating Card
import StoreFooter from '../components/GenralStore/StoreFooter';

const GenralHome = () => {
  return (
    <div className="min-h-screen bg-slate-50/50">
      {/* 1. Header Section */}
      <StoreHeader />

      {/* 2. Info Cards (Overlapping Effect) */}
      <div className="mt-[-60px] relative z-20"> 
        <InfoCards />
      </div>

      <main className="py-16 space-y-24">
        
        {/* 3. Premium Discount Banner Section */}
        <section className="container mx-auto px-4">
          <PremiumDiscountBanner />
        </section>

        {/* 4. Product Categories Section */}
        <section className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight uppercase">
              Explore Our <span className="text-blue-600">Categories</span>
            </h2>
            <p className="text-slate-500 mt-3 font-medium max-w-lg mx-auto">
              Freshness you can taste, quality you can trust. Everything your kitchen needs in one place.
            </p>
          </div>
          <ProductCards />
        </section>

        {/* 5. Feedback & Rating Section */}
        <section className="container mx-auto px-4 bg-white/50 py-20 rounded-[3rem] border border-slate-100">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="space-y-6 text-center lg:text-left px-6">
              <h2 className="text-4xl font-black text-slate-900 leading-tight">
                Your Opinion <br /> 
                <span className="text-indigo-600 font-extrabold italic text-5xl">Matters To Us!</span>
              </h2>
              <p className="text-slate-500 text-lg font-medium">
                Hum har customer ki voice sunte hain. Bataiye hum kaise aur behtar kar sakte hain taaki aapko har baar <span className="text-indigo-500 font-bold italic">"Aaye haaye sawad he aagya"</span> wala feel mile.
              </p>
            </div>
            
            {/* Rating Card Component */}
            <div className="flex justify-center lg:justify-end">
              <PremiumRatingCard />
            </div>
          </div>
        </section>

      </main>

      {/* 6. Footer */}
      <StoreFooter />
    </div>
  );
};

export default GenralHome;