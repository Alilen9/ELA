
import React from 'react';

import { ShoppingBag, User, Search, Menu, Sparkles } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onCartOpen: () => void;
  onStylistOpen: () => void;
}

export const Header: React.FC<HeaderProps> = ({ cartCount, onCartOpen, onStylistOpen }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="bg-black text-white py-1.5 text-center text-[10px] tracking-widest uppercase">
        Free Delivary on oders over 1000 kshs
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-4 md:hidden">
            <Menu className="w-6 h-6 text-gray-700" />
          </div>

          <nav className="hidden md:flex space-x-8 text-xs font-semibold uppercase tracking-widest text-gray-600">
            <a href="#/shop" className="hover:text-black transition-colors">Shop All</a>
            <a href="#/new" className="hover:text-black transition-colors">New Arrivals</a>
            <a href="#/best-sellers" className="hover:text-black transition-colors">Bestsellers</a>
          </nav>

        <div className="flex-shrink-0 flex items-center">
  <a href="#" className="flex items-center">
    <img
      src="/images/logo2.png"
      alt="ELA Logo"
      className="h-10 w-auto"
    />
  </a>
</div>



          <div className="flex items-center space-x-6">
            <button 
              onClick={onStylistOpen}
              className="flex items-center space-x-2 bg-blush px-3 py-1.5 rounded-full text-pink-600 font-semibold text-xs animate-pulse"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">AI STYLIST</span>
            </button>
            <button className="hidden sm:block text-gray-700 hover:text-black">
              <Search className="w-5 h-5" />
            </button>
            <button className="hidden sm:block text-gray-700 hover:text-black">
              <User className="w-5 h-5" />
            </button>
            <button 
              onClick={onCartOpen}
              className="relative text-gray-700 hover:text-black"
            >
              <ShoppingBag className="w-6 h-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gold text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
