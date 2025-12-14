import React from 'react';
import { ViewState } from '../types';

interface BottomNavProps {
  currentView: ViewState;
  setCurrentView: (view: ViewState) => void;
  onProfileClick: () => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, setCurrentView, onProfileClick }) => {
  const getIconClass = (isActive: boolean) => 
    `w-6 h-6 mb-1 transition-colors duration-300 ${isActive ? 'text-black' : 'text-gray-400'}`;

  const getTextClass = (isActive: boolean) =>
    `text-[10px] uppercase tracking-widest font-medium transition-colors duration-300 ${isActive ? 'text-black' : 'text-gray-400'}`;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 h-20 pb-4 flex justify-around items-center z-[70] md:hidden shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
      
      {/* Home */}
      <button 
        onClick={() => setCurrentView('HOME')} 
        className="flex flex-col items-center justify-center w-full h-full active:scale-95 transition-transform"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={getIconClass(currentView === 'HOME')}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
        </svg>
        <span className={getTextClass(currentView === 'HOME')}>主页</span>
      </button>

      {/* Courses */}
      <button 
        onClick={() => setCurrentView('COURSES')} 
        className="flex flex-col items-center justify-center w-full h-full active:scale-95 transition-transform"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={getIconClass(currentView === 'COURSES')}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
        </svg>
        <span className={getTextClass(currentView === 'COURSES')}>课程</span>
      </button>

      {/* Shop */}
      <button 
        onClick={() => setCurrentView('SHOP')} 
        className="flex flex-col items-center justify-center w-full h-full active:scale-95 transition-transform"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={getIconClass(currentView === 'SHOP')}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
        </svg>
        <span className={getTextClass(currentView === 'SHOP')}>商城</span>
      </button>

      {/* Digital Collectibles (New) */}
      <button 
        onClick={() => setCurrentView('DIGITAL_COLLECTIBLES')} 
        className="flex flex-col items-center justify-center w-full h-full active:scale-95 transition-transform"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={getIconClass(currentView === 'DIGITAL_COLLECTIBLES')}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
        </svg>
        <span className={getTextClass(currentView === 'DIGITAL_COLLECTIBLES')}>藏品</span>
      </button>

      {/* Personal Center */}
      <button 
        onClick={onProfileClick} 
        className="flex flex-col items-center justify-center w-full h-full active:scale-95 transition-transform"
      >
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={getIconClass(false)}>
           <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
        </svg>
        <span className={getTextClass(false)}>我的</span>
      </button>
      
    </div>
  );
};