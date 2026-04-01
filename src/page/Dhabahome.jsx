import React from 'react';
import DhabaHeader from "../components/Dhabarestaurant/DhabaHeader";
import BookYourTable from "../components/Dhabarestaurant/bookyourtable";
import DhabaFooter from "../components/Dhabarestaurant/DhabaFooter"; // Naya Import

const Dhabahome = () => {
  return (
    <div className="flex flex-col min-h-screen bg-[#1a161f]">
      <DhabaHeader />
      
      <main className="flex-grow">
        <BookYourTable />
      </main>
      
      {/* Footer Component Call */}
      <DhabaFooter />
    </div>
  );
};

export default Dhabahome;