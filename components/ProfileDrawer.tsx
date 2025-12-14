import React from 'react';

interface UserProfile {
  name: string;
  email: string;
  title: string;
}

interface ProfileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  onEditProfile: () => void;
  user: UserProfile;
}

export const ProfileDrawer: React.FC<ProfileDrawerProps> = ({ isOpen, onClose, onLogout, onEditProfile, user }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl flex flex-col animate-fade-in-up">
        {/* Header */}
        <div className="p-8 border-b border-gray-100 flex justify-between items-center bg-white">
          <h2 className="font-serif text-2xl italic">个人中心</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto bg-white">
          {/* User Info with Top-Right Edit Button */}
          <div className="p-8 flex items-center relative bg-art-gray/30">
            <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center text-3xl font-serif text-gray-400 uppercase shrink-0">
              {user.name.charAt(0)}
            </div>
            <div className="ml-6">
              <h3 className="text-xl font-serif">{user.name}</h3>
              <p className="text-xs text-gray-500 uppercase tracking-widest mt-1">{user.title}</p>
              <p className="text-sm text-gray-600 mt-2">{user.email}</p>
            </div>
            <button 
              onClick={onEditProfile}
              className="absolute top-6 right-6 text-xs text-gray-400 hover:text-black border-b border-transparent hover:border-black transition-all pb-0.5"
            >
              编辑
            </button>
          </div>

          {/* Order Navigation */}
          <div className="px-8 py-6 border-b border-gray-100">
            <div className="grid grid-cols-4 gap-4">
              <button className="flex flex-col items-center space-y-2 group">
                <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 text-gray-600 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
                  </svg>
                </div>
                <span className="text-[10px] text-gray-500 group-hover:text-black transition-colors font-medium">待付款</span>
              </button>

              <button className="flex flex-col items-center space-y-2 group">
                 <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 text-gray-600 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9" />
                  </svg>
                </div>
                <span className="text-[10px] text-gray-500 group-hover:text-black transition-colors font-medium">待收货</span>
              </button>

              <button className="flex flex-col items-center space-y-2 group">
                 <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 text-gray-600 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 12c0-1.232-.046-2.453-.138-3.662a4.006 4.006 0 00-3.7-3.7 48.678 48.678 0 00-7.324 0 4.006 4.006 0 00-3.7 3.7c-.017.22-.032.441-.046.662M19.5 12l3-3m-3 3l-3-3m-12 3c0 1.232.046 2.453.138 3.662a4.006 4.006 0 003.7 3.7 48.656 48.656 0 007.324 0 4.006 4.006 0 003.7-3.7c.017-.22.032-.441.046-.662M4.5 12l3 3m-3-3l-3 3" />
                  </svg>
                </div>
                <span className="text-[10px] text-gray-500 group-hover:text-black transition-colors font-medium">售后</span>
              </button>

              <button className="flex flex-col items-center space-y-2 group">
                 <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-50 text-gray-600 group-hover:bg-black group-hover:text-white transition-colors duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                </div>
                <span className="text-[10px] text-gray-500 group-hover:text-black transition-colors font-medium">全部订单</span>
              </button>
            </div>
          </div>

          {/* Menu Links */}
          <div className="p-8 space-y-8">
            <section>
              <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-gray-400 mb-6">我的课程</h4>
              <div className="space-y-4">
                <div className="flex gap-4 group cursor-pointer">
                  <div className="w-16 h-12 bg-gray-100 overflow-hidden">
                     <img src="https://picsum.photos/seed/artmarket/200/200" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div>
                    <h5 className="font-serif text-sm group-hover:underline">艺术市场：经济与实践</h5>
                    <div className="w-full bg-gray-100 h-1 mt-2 rounded-full overflow-hidden">
                      <div className="bg-black w-2/3 h-full"></div>
                    </div>
                    <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wide">进度 65%</p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h4 className="text-xs font-bold tracking-[0.2em] uppercase text-gray-400 mb-6">即将参加</h4>
              <div className="border border-gray-100 p-4 hover:border-black transition-colors cursor-pointer">
                 <div className="text-xs text-gray-400 uppercase tracking-wider mb-2">2024年10月10日</div>
                 <h5 className="font-serif text-lg mb-1">秋季拍卖预展</h5>
                 <p className="text-xs text-gray-500">纽约大礼堂</p>
              </div>
            </section>
          </div>
        </div>

        <div className="p-6 border-t border-gray-100">
          <button 
            onClick={onLogout}
            className="w-full border border-gray-200 text-gray-500 py-4 text-xs uppercase tracking-widest hover:bg-black hover:text-white hover:border-black transition-all"
          >
            退出登录
          </button>
        </div>
      </div>
    </div>
  );
};