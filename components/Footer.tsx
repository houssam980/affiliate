
import React from 'react';
import ShieldCheckIcon from './icons/ShieldCheckIcon';
import LeafIcon from './icons/LeafIcon';
import GlobeIcon from './icons/GlobeIcon';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Shop</h3>
            <ul className="mt-4 space-y-4">
              <li><a href="#" className="text-base text-gray-300 hover:text-white">Skincare</a></li>
              <li><a href="#" className="text-base text-gray-300 hover:text-white">Supplements</a></li>
              <li><a href="#" className="text-base text-gray-300 hover:text-white">Grooming</a></li>
              <li><a href="#" className="text-base text-gray-300 hover:text-white">Fitness</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">About</h3>
            <ul className="mt-4 space-y-4">
              <li><a href="#" className="text-base text-gray-300 hover:text-white">Our Story</a></li>
              <li><a href="#" className="text-base text-gray-300 hover:text-white">Ingredients</a></li>
              <li><a href="#" className="text-base text-gray-300 hover:text-white">Reviews</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">Support</h3>
            <ul className="mt-4 space-y-4">
              <li><a href="#" className="text-base text-gray-300 hover:text-white">Contact Us</a></li>
              <li><a href="#" className="text-base text-gray-300 hover:text-white">FAQ</a></li>
              <li><a href="#" className="text-base text-gray-300 hover:text-white">Shipping & Returns</a></li>
            </ul>
          </div>
          <div className="text-center md:text-left">
             <h3 className="text-sm font-semibold text-gray-400 tracking-wider uppercase">ELYSIAN</h3>
             <p className="mt-4 text-gray-300">The new standard in men's wellness.</p>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
                <div className="flex justify-center space-x-4">
                    <div className="flex items-center space-x-2">
                        <ShieldCheckIcon className="h-6 w-6 text-amber-400"/>
                        <span className="text-sm text-gray-400">100% Secure Checkout</span>
                    </div>
                     <div className="flex items-center space-x-2">
                        <LeafIcon className="h-6 w-6 text-amber-400"/>
                        <span className="text-sm text-gray-400">Cruelty-Free</span>
                    </div>
                     <div className="flex items-center space-x-2">
                        <GlobeIcon className="h-6 w-6 text-amber-400"/>
                        <span className="text-sm text-gray-400">Made in the USA</span>
                    </div>
                </div>
                 <p className="text-base text-gray-400 md:order-1">&copy; 2024 Elysian Men. All rights reserved.</p>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
