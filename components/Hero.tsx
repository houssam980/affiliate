
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-gray-900 pt-16 pb-24 sm:pt-24 sm:pb-32 lg:pt-32">
       <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-900 to-navy-900/30 opacity-50"></div>
       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tighter">
              <span className="block">ELEVATE YOUR</span>
              <span className="block text-amber-400">ESSENTIALS.</span>
            </h1>
            <p className="mt-6 max-w-lg mx-auto lg:mx-0 text-lg sm:text-xl text-gray-300">
              Premium, science-backed formulas designed for the modern man. Unleash your potential with superior skincare, targeted supplements, and precision grooming tools.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#" className="inline-block bg-amber-400 text-gray-900 font-bold text-lg px-8 py-4 rounded-md hover:bg-amber-500 transition-transform duration-200 transform hover:scale-105">
                Discover The Range
              </a>
              <a href="#" className="inline-block bg-gray-700 text-white font-bold text-lg px-8 py-4 rounded-md hover:bg-gray-600 transition-transform duration-200 transform hover:scale-105">
                Learn Our Philosophy
              </a>
            </div>
          </div>
          <div className="relative h-96 lg:h-auto">
             <div className="grid grid-cols-2 gap-4">
                <div className="relative group overflow-hidden rounded-lg transform translate-y-8">
                    <img className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://images.unsplash.com/photo-1621607512165-2241de1f0a7a?q=80&w=800&h=1000&fit=crop" alt="Men's skincare product"/>
                    <div className="absolute inset-0 bg-black/40"></div>
                </div>
                <div className="relative group overflow-hidden rounded-lg">
                    <img className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" src="https://images.unsplash.com/photo-1631779951689-ac84a9e52589?q=80&w=800&h=1000&fit=crop" alt="Man applying face cream"/>
                    <div className="absolute inset-0 bg-black/40"></div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
