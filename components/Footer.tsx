import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-art-black text-white py-20 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <h3 className="font-serif text-2xl mb-6">ArtVenture</h3>
          <p className="text-gray-400 text-sm leading-relaxed">
            伦敦 • 纽约 • 洛杉矶
          </p>
        </div>
        
        <div>
          <h4 className="text-xs font-bold tracking-widest uppercase mb-6 text-gray-500">学术项目</h4>
          <ul className="space-y-4 text-sm text-gray-300">
            <li><a href="#" className="hover:text-white transition-colors">硕士课程</a></li>
            <li><a href="#" className="hover:text-white transition-colors">学期课程</a></li>
            <li><a href="#" className="hover:text-white transition-colors">暑期进修</a></li>
            <li><a href="#" className="hover:text-white transition-colors">在线学习</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold tracking-widest uppercase mb-6 text-gray-500">联系我们</h4>
          <ul className="space-y-4 text-sm text-gray-300">
            <li><a href="#" className="hover:text-white transition-colors">咨询我们</a></li>
            <li><a href="#" className="hover:text-white transition-colors">职业机会</a></li>
            <li><a href="#" className="hover:text-white transition-colors">新闻中心</a></li>
            <li><a href="#" className="hover:text-white transition-colors">校友网络</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold tracking-widest uppercase mb-6 text-gray-500">订阅通讯</h4>
          <p className="text-sm text-gray-400 mb-4">随时了解艺术市场动态。</p>
          <div className="flex border-b border-gray-700 pb-2">
            <input 
              type="email" 
              placeholder="您的邮箱地址" 
              className="bg-transparent w-full outline-none text-white placeholder-gray-600 text-sm"
            />
            <button className="text-xs uppercase tracking-widest text-gray-400 hover:text-white whitespace-nowrap ml-2">订阅</button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-gray-900 text-xs text-gray-600 flex justify-between">
        <p>&copy; 2024 ArtVenture. 保留所有权利。</p>
        <div className="space-x-4">
          <a href="#" className="hover:text-gray-400">隐私政策</a>
          <a href="#" className="hover:text-gray-400">使用条款</a>
        </div>
      </div>
    </footer>
  );
};