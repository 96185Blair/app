import React from 'react';
import { ViewState } from '../types';

interface NavbarProps {
  currentView: ViewState;
  setCurrentView: (view: ViewState) => void;
  cartCount: number;
  toggleCart: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, setCurrentView, cartCount, toggleCart }) => {
  const navItems: { label: string; value: ViewState }[] = [
    { label: '课程', value: 'COURSES' },
    { label: '活动', value: 'EVENTS' },
    { label: '商店', value: 'SHOP' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <button 
          onClick={() => setCurrentView('HOME')}
          className="text-2xl font-serif tracking-tighter hover:opacity-70 transition-opacity uppercase"
        >
          ArtVenture
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-12">
          {navItems.map((item) => (
            <button
              key={item.value}
              onClick={() => setCurrentView(item.value)}
              className={`text-sm tracking-widest uppercase transition-colors duration-300 ${
                currentView === item.value ? 'text-black font-semibold border-b border-black' : 'text-gray-500 hover:text-black'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-6">
          <button 
            onClick={toggleCart}
            className="relative group p-2"
          >
            <span className="text-sm font-medium tracking-widest group-hover:text-gray-600">购物车 ({cartCount})</span>
          </button>
        </div>
      </div>
    </nav>
  );
};