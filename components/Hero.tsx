import React from 'react';
import { ViewState } from '../types';

interface HeroProps {
  setCurrentView: (view: ViewState) => void;
}

export const Hero: React.FC<HeroProps> = ({ setCurrentView }) => {
  return (
    <div className="relative h-[85vh] w-full overflow-hidden bg-black text-white">
      <div className="absolute inset-0">
        <img 
          src="https://picsum.photos/seed/museum_interior/1920/1080" 
          alt="Institute Interior" 
          className="w-full h-full object-cover opacity-60"
        />
      </div>
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
        <h2 className="text-sm md:text-base tracking-[0.3em] uppercase mb-6 opacity-90">
          全球标准 · 卓越典范
        </h2>
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif mb-8 leading-tight max-w-4xl">
          艺术与<span className="italic">商业</span>的未来
        </h1>
        <p className="max-w-xl text-lg md:text-xl font-light leading-relaxed mb-12 text-gray-200">
          自1969年以来，引领艺术商业教育与文化领导力。
          <br/>探索我们的课程，参与独家活动，或选藏精选出版物。
        </p>
        <div className="flex flex-col md:flex-row gap-6">
          <button 
            onClick={() => setCurrentView('COURSES')}
            className="bg-white text-black px-10 py-4 text-sm tracking-widest uppercase hover:bg-gray-200 transition-colors"
          >
            探索课程
          </button>
          <button 
            onClick={() => setCurrentView('EVENTS')}
            className="border border-white text-white px-10 py-4 text-sm tracking-widest uppercase hover:bg-white hover:text-black transition-colors"
          >
            浏览活动
          </button>
        </div>
      </div>
    </div>
  );
};