import React, { useState, useEffect } from 'react';
import { ViewState, CartItem, Course, Event, Product, Category, DigitalItem } from './types';
import { COURSES, EVENTS, PRODUCTS, DIGITAL_ITEMS } from './constants';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { ArtAdvisor } from './components/ArtAdvisor';
import { AuthModal } from './components/AuthModal';
import { ProfileDrawer } from './components/ProfileDrawer';
import { BottomNav } from './components/BottomNav';

// Internal component for the Cart Drawer
const CartDrawer: React.FC<{ 
  isOpen: boolean; 
  onClose: () => void; 
  items: CartItem[]; 
  onRemove: (id: string) => void;
  total: number; 
}> = ({ isOpen, onClose, items, onRemove, total }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl flex flex-col transform transition-transform duration-300 ease-in-out">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-white">
          <h2 className="font-serif text-2xl italic">您的精选</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {items.length === 0 ? (
            <div className="text-center text-gray-400 mt-20">
              <p className="mb-4">您的购物车是空的。</p>
              <button onClick={onClose} className="text-black underline text-sm uppercase tracking-widest">
                继续浏览
              </button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4">
                <img src={item.image} alt={item.title} className="w-20 h-20 object-cover bg-gray-100" />
                <div className="flex-1">
                  <div className="flex justify-between items-start">
                    <h3 className="font-serif text-lg leading-tight">{item.title}</h3>
                    <button onClick={() => onRemove(item.id)} className="text-gray-400 hover:text-black text-xs ml-2">移除</button>
                  </div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mt-1">{item.category}</p>
                  <div className="mt-2 flex justify-between items-end">
                    <span className="text-sm">数量: {item.quantity}</span>
                    <span className="font-medium">${item.price * item.quantity}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 bg-gray-50 border-t border-gray-100">
            <div className="flex justify-between mb-6 text-lg font-serif">
              <span>小计</span>
              <span>${total}</span>
            </div>
            <button className="w-full bg-black text-white py-4 text-sm uppercase tracking-widest hover:bg-gray-800 transition-colors">
              去结账
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// Internal component for Edit Profile View
const EditProfileView: React.FC<{
  user: { name: string; title: string; email: string };
  onSave: (newUser: { name: string; title: string; email: string }) => void;
  onCancel: () => void;
}> = ({ user, onSave, onCancel }) => {
  const [formData, setFormData] = useState(user);
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      onSave(formData);
      setIsSaving(false);
    }, 800);
  };

  return (
    <div className="min-h-screen bg-white pt-8 pb-24 animate-fade-in">
      <div className="max-w-2xl mx-auto px-6">
        <div className="flex justify-between items-center mb-12">
           <h1 className="font-serif text-3xl">编辑个人资料</h1>
           <button onClick={onCancel} className="text-sm text-gray-400 hover:text-black transition-colors uppercase tracking-widest">
             取消
           </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-12">
          {/* Avatar Section */}
          <div className="flex justify-center">
            <div className="relative group cursor-pointer">
              <div className="w-32 h-32 rounded-full bg-art-gray flex items-center justify-center text-4xl font-serif text-gray-400 border border-gray-100 uppercase">
                {formData.name.charAt(0)}
              </div>
              <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white text-xs uppercase tracking-widest">更换照片</span>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="group">
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2 group-focus-within:text-black transition-colors">姓名</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full border-b border-gray-200 py-3 text-xl font-serif focus:border-black focus:outline-none transition-colors bg-transparent"
              />
            </div>

            {/* Read-only Identity Field */}
            <div className="group">
              <div className="flex justify-between items-baseline mb-2">
                <label className="block text-xs uppercase tracking-widest text-gray-400 group-focus-within:text-black transition-colors">用户身份</label>
                <div className="flex items-center space-x-1">
                   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3 text-gray-400">
                      <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
                   </svg>
                   <span className="text-[10px] text-gray-400 tracking-wide">已锁定</span>
                </div>
              </div>
              <input 
                type="text" 
                value={formData.title}
                disabled
                className="w-full border-b border-gray-100 py-3 text-xl font-serif text-gray-400 bg-transparent cursor-not-allowed select-none focus:outline-none"
              />
              <p className="mt-2 text-[10px] text-gray-400 leading-relaxed">
                当前身份需通过官方认证变更。如需升级为专家或机构账户，请联系客户服务部门提交资质审核。
              </p>
            </div>

            <div className="group">
              <label className="block text-xs uppercase tracking-widest text-gray-400 mb-2 group-focus-within:text-black transition-colors">邮箱地址</label>
              <input 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full border-b border-gray-200 py-3 text-xl font-serif focus:border-black focus:outline-none transition-colors bg-transparent"
              />
            </div>
          </div>

          <div className="pt-8">
            <button 
              type="submit"
              disabled={isSaving}
              className="w-full bg-black text-white py-5 text-sm uppercase tracking-[0.2em] hover:bg-gray-800 transition-all disabled:opacity-70"
            >
              {isSaving ? '保存中...' : '保存更改'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Section Components
const SectionHeader: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
  <div className="py-16 md:py-24 text-center px-4">
    <h2 className="text-sm md:text-base tracking-[0.2em] uppercase text-gray-500 mb-4">{subtitle}</h2>
    <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-black">{title}</h1>
    <div className="w-20 h-px bg-black mx-auto mt-8"></div>
  </div>
);

const CourseCard: React.FC<{ course: Course; onAdd: (item: Course) => void }> = ({ course, onAdd }) => (
  <div className="group cursor-pointer">
    <div className="relative overflow-hidden aspect-[4/3] mb-6 bg-gray-100">
      <img 
        src={course.image} 
        alt={course.title} 
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
      {/* Level Tag */}
      <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1">
        <span className="text-[10px] font-bold tracking-widest uppercase text-black">{course.level}</span>
      </div>
    </div>
    <div className="space-y-2">
      <div className="flex justify-between items-baseline border-b border-gray-100 pb-2 mb-2">
        <span className="text-xs font-bold tracking-widest uppercase text-gray-400">{course.instructor}</span>
        <span className="text-sm font-serif italic">${course.price}</span>
      </div>
      <h3 className="text-xl font-serif leading-tight group-hover:text-gray-700 transition-colors">{course.title}</h3>
      <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">{course.description}</p>
      <div className="pt-2 flex justify-between items-center mt-2">
        <span className="text-xs text-gray-400 uppercase tracking-wider">{course.duration}</span>
        <button 
          onClick={() => onAdd(course)}
          className="text-xs font-bold uppercase tracking-widest border border-black px-4 py-2 hover:bg-black hover:text-white transition-all"
        >
          查看详情
        </button>
      </div>
    </div>
  </div>
);

const CourseSection: React.FC<{ 
  title: string; 
  subtitle: string; 
  description: string;
  courses: Course[]; 
  onAdd: (item: Course) => void;
  isDark?: boolean;
}> = ({ title, subtitle, description, courses, onAdd, isDark = false }) => (
  <div className={`py-20 px-6 ${isDark ? 'bg-black text-white' : 'bg-white text-black'}`}>
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-xl">
          <span className={`text-xs font-bold tracking-[0.2em] uppercase block mb-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            {subtitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">{title}</h2>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} leading-relaxed font-light`}>
            {description}
          </p>
        </div>
        <div className={`h-px w-full md:w-1/3 ${isDark ? 'bg-gray-800' : 'bg-gray-200'}`}></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {courses.map(course => (
          <div key={course.id} className={isDark ? 'text-white' : ''}>
             {/* Custom rendering for dark mode card adjustments if needed, 
                 but standard CourseCard works if we handle text colors inside it or keep it white bg.
                 For high contrast, let's keep cards clean. */}
             <div className="group cursor-pointer">
                <div className="relative overflow-hidden aspect-[4/3] mb-6 bg-gray-800">
                  <img 
                    src={course.image} 
                    alt={course.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute top-4 left-4 bg-white px-3 py-1">
                    <span className="text-[10px] font-bold tracking-widest uppercase text-black">{course.level}</span>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className={`flex justify-between items-baseline border-b pb-2 mb-2 ${isDark ? 'border-gray-800' : 'border-gray-100'}`}>
                    <span className="text-xs font-bold tracking-widest uppercase text-gray-500">{course.instructor}</span>
                    <span className="text-sm font-serif italic">${course.price}</span>
                  </div>
                  <h3 className="text-xl font-serif leading-tight opacity-90 group-hover:opacity-70 transition-opacity">{course.title}</h3>
                  <p className={`text-sm line-clamp-2 leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{course.description}</p>
                  <div className="pt-4 flex justify-between items-center">
                    <span className="text-xs text-gray-500 uppercase tracking-wider">{course.duration}</span>
                    <button 
                      onClick={() => onAdd(course)}
                      className={`text-xs font-bold uppercase tracking-widest border px-4 py-2 transition-all ${
                        isDark 
                          ? 'border-white text-white hover:bg-white hover:text-black' 
                          : 'border-black text-black hover:bg-black hover:text-white'
                      }`}
                    >
                      报名
                    </button>
                  </div>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const EventCard: React.FC<{ event: Event; onAdd: (item: Event) => void }> = ({ event, onAdd }) => (
  <div className="flex flex-col md:flex-row border-b border-gray-200 py-12 gap-8 group">
    <div className="w-full md:w-1/4">
       <div className="text-5xl font-serif text-gray-300 group-hover:text-black transition-colors">
         {event.date.includes('月') ? event.date.split('月')[0] + '月' : '常设'} 
         <span className="block text-2xl mt-1">
           {event.date.includes('月') ? event.date.split('月')[1] : 'EXHIBITION'}
         </span>
       </div>
       <div className="mt-2 text-sm text-gray-500 uppercase tracking-widest">{event.time}</div>
    </div>
    <div className="flex-1">
      <h3 className="text-3xl font-serif mb-3">{event.title}</h3>
      <p className="text-gray-600 mb-2 font-light">{event.location}</p>
      <p className="text-gray-500 text-sm leading-relaxed max-w-xl">{event.description}</p>
    </div>
    <div className="flex flex-col items-end justify-between">
      <span className="text-xl font-serif italic mb-4 md:mb-0">${event.price}</span>
      <button 
        onClick={() => onAdd(event)}
        className="bg-transparent border border-gray-300 px-8 py-3 text-xs uppercase tracking-widest hover:bg-black hover:text-white hover:border-black transition-all"
      >
        购买门票
      </button>
    </div>
  </div>
);

// --- Taobao Style Components (Black & White Palette) ---

interface TaobaoHeaderProps {
  onBack?: () => void;
  placeholder?: string;
}

const TaobaoHeader: React.FC<TaobaoHeaderProps> = ({ onBack, placeholder = "搜索艺术品、版画或书籍..." }) => (
  <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md px-4 py-2 border-b border-gray-100 flex items-center gap-3">
    {onBack && (
      <button onClick={onBack} className="p-1 mr-1 text-gray-600 hover:text-black transition-colors">
         <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
      </button>
    )}
    <div className="flex-1 relative">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
        <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
        </svg>
      </div>
      <input 
        type="text" 
        placeholder={placeholder}
        className="w-full bg-gray-50 border border-transparent rounded-full py-2 pl-10 pr-10 text-sm focus:outline-none focus:bg-white focus:border-black transition-all placeholder-gray-400 text-black"
      />
      <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-gray-400">
          <path fillRule="evenodd" d="M1 8a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 018.07 3h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0016.07 6H17a2 2 0 012 2v8a2 2 0 01-2 2H3a2 2 0 01-2-2V8zm13.5 3a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM10 14a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
        </svg>
      </div>
    </div>
    <button className="bg-black text-white px-4 py-2 rounded-full text-xs font-bold tracking-wider hover:bg-gray-800 transition-colors">搜索</button>
  </div>
);

const TaobaoIconNav = ({ onNavigate }: { onNavigate: (view: ViewState) => void }) => {
  // Black & White Palette
  const icons = [
    { 
      name: "艺术周边", 
      color: "bg-black text-white border border-black",
      path: "M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" 
    }, 
    { 
      name: "IP联名", 
      color: "bg-black text-white border border-black",
      path: "M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" 
    }, 
    { 
      name: "衍生品", 
      color: "bg-black text-white border border-black",
      path: "M21 7.5l-9-5.25L3 7.5m18 0l-9 5.25m9-5.25v9l-9 5.25M3 7.5l9 5.25M3 7.5v9l9 5.25m0-9v9"
    }, 
    { 
      name: "书本杂志", 
      color: "bg-black text-white border border-black",
      path: "M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" 
    }, 
    { 
      name: "体验空间", 
      color: "bg-black text-white border border-black",
      path: "M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.75h.008v.008h-.008v-.008zm0 3h.008v.008h-.008v-.008z" 
    }, 
  ];
  return (
    <div className="flex justify-between px-6 py-8 bg-white">
      {icons.map((icon, idx) => (
        <div 
          key={idx} 
          className="flex flex-col items-center gap-3 cursor-pointer group"
          onClick={() => icon.name === "体验空间" ? onNavigate('EXPERIENCE') : null}
        >
          <div className={`w-12 h-12 rounded-[20px] flex items-center justify-center ${icon.color} group-hover:scale-105 transition-transform duration-300 shadow-sm border border-gray-100`}>
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                <path fillRule="evenodd" d={icon.path} clipRule="evenodd" />
              </svg>
          </div>
          <span className="text-[10px] text-black font-medium tracking-wide">{icon.name}</span>
        </div>
      ))}
    </div>
  );
};

const ShopCarousel = () => {
  const slides = [
    { id: 1, image: 'https://picsum.photos/seed/art_collab/800/600', title: '艺术家联名系列', subtitle: '当代潮流与经典艺术的碰撞', tag: '限量' },
    { id: 2, image: 'https://picsum.photos/seed/art_books/800/600', title: '艺术书店', subtitle: '全球限量画册与学术期刊', tag: '独家' },
    { id: 3, image: 'https://picsum.photos/seed/art_space/800/600', title: '艺术生活空间', subtitle: '沉浸式展览与美学工坊', tag: '预约' }
  ];

  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000); // Slower interval for high-end feel
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="pt-2">
      <div className="relative w-full h-[32rem] overflow-hidden shadow-2xl">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-[2000ms] ease-out ${
              index === current ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-110 z-0'
            }`}
          >
            <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-8 md:p-12">
               <div className={`transform transition-all duration-1000 delay-500 ${index === current ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-white text-black text-[10px] px-2 py-0.5 uppercase tracking-widest">{slide.tag}</span>
                    <div className="h-px w-8 bg-white/50"></div>
                  </div>
                  <h3 className="text-white font-serif text-3xl md:text-4xl mb-2 drop-shadow-lg italic">{slide.title}</h3>
                  <p className="text-gray-300 text-sm md:text-base tracking-widest font-light">{slide.subtitle}</p>
               </div>
            </div>
          </div>
        ))}
        
        {/* Elegant Indicators */}
        <div className="absolute bottom-8 right-8 z-20 flex space-x-2">
          {slides.map((_, idx) => (
             <button
               key={idx}
               onClick={() => setCurrent(idx)}
               className={`h-0.5 transition-all duration-700 ${idx === current ? 'w-8 bg-white' : 'w-4 bg-white/40'}`}
             />
          ))}
        </div>
      </div>
    </div>
  );
};

interface TaobaoProductCardProps {
  product: Product;
  onAdd: (item: Product) => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

const TaobaoProductCard: React.FC<TaobaoProductCardProps> = ({ product, onAdd, isFavorite, onToggleFavorite }) => (
  <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col h-full group border border-gray-100 relative">
    <div className="relative w-full pt-[100%] bg-gray-50">
      <img 
        src={product.image} 
        alt={product.title} 
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      {/* Heart Icon */}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite(product.id);
        }}
        className="absolute top-2 right-2 p-2 rounded-full bg-white/70 backdrop-blur-md hover:bg-black hover:text-white transition-all shadow-sm z-10 active:scale-90"
      >
        {isFavorite ? (
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-black animate-fade-in">
            <path d="M11.645 20.91l-.007-.003-.022-.012a15.247 15.247 0 01-.383-.218 25.18 25.18 0 01-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0112 5.052 5.5 5.5 0 0116.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 01-4.244 3.17 15.247 15.247 0 01-.383.219l-.022.012-.007.004-.003.001a.752.752 0 01-.704 0l-.003-.001z" />
          </svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-400">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
          </svg>
        )}
      </button>
    </div>
    <div className="p-3 flex flex-col flex-1">
      <h3 className="text-sm font-medium text-black line-clamp-2 leading-tight min-h-[2.5rem] mb-2 font-serif">
        <span className="inline-block bg-black text-white text-[10px] px-1 rounded-sm mr-1 align-middle leading-4">严选</span>
        {product.title}
      </h3>
      
      <div className="flex flex-wrap gap-1 mb-3">
         <span className="text-[10px] text-black border border-black px-1 rounded">包邮</span>
         <span className="text-[10px] text-gray-500 border border-gray-200 px-1 rounded">200+ 收藏</span>
      </div>

      <div className="mt-auto flex items-end justify-between">
        <div className="flex items-baseline text-black">
           <span className="text-xs font-bold">¥</span>
           <span className="text-xl font-bold font-serif">{product.price * 7}</span>
           <span className="text-[10px] text-gray-400 ml-1 line-through">¥{product.price * 10}</span>
        </div>
        <button 
          onClick={() => onAdd(product)}
          className="bg-black text-white p-2 rounded-full hover:bg-gray-800 transition-colors shadow-sm"
        >
           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
              <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
            </svg>
        </button>
      </div>
    </div>
  </div>
);

interface ShopViewProps {
  addToCart: (item: any) => void;
  onNavigate: (view: ViewState) => void;
}

const ShopView: React.FC<ShopViewProps> = ({ addToCart, onNavigate }) => {
  // Duplicate products to simulate a full feed
  const feedProducts = [...PRODUCTS, ...PRODUCTS, ...PRODUCTS];
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) 
        ? prev.filter(favId => favId !== id) 
        : [...prev, id]
    );
  };
  
  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Search Header */}
      <TaobaoHeader />
      
      {/* Featured Carousel (Moved Up) */}
      <ShopCarousel />

      {/* Icon Navigation (Moved Down) */}
      <TaobaoIconNav onNavigate={onNavigate} />

      {/* Product Feed */}
      <div className="px-4 mt-6">
        <h3 className="font-serif italic text-lg mb-4 flex items-center gap-2 text-black">
           <span className="w-1 h-4 bg-black rounded-full"></span>
           猜你喜欢
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {feedProducts.map((product, idx) => (
             <TaobaoProductCard 
                key={`${product.id}-${idx}`} 
                product={product} 
                onAdd={addToCart} 
                isFavorite={favorites.includes(product.id)}
                onToggleFavorite={toggleFavorite}
             />
          ))}
        </div>
      </div>
    </div>
  );
};


export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [activeCollectionTab, setActiveCollectionTab] = useState<'ALL' | 'TICKET' | 'FIGURE' | 'BOOK' | 'BADGE'>('ALL');
  
  // User State
  const [user, setUser] = useState({
    name: 'Art Lover',
    title: '普通用户', // Changed to reflect "average user" status
    email: 'member@artventure.com'
  });

  // Centralized navigation handler
  const handleViewChange = (view: ViewState) => {
    setCurrentView(view);
    // Close all drawers/modals when navigating
    setIsProfileOpen(false);
    setIsCartOpen(false);
    setIsAuthOpen(false);
    // Scroll to top
    window.scrollTo(0, 0);
  };

  const addToCart = (item: Course | Event | Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const handleAuthClick = () => {
    if (isLoggedIn) {
      setIsProfileOpen(true);
    } else {
      setIsAuthOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setIsAuthOpen(false);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setIsProfileOpen(false);
    handleViewChange('HOME');
  };

  const handleEditProfile = () => {
    // Navigate to edit profile view
    handleViewChange('PROFILE_EDIT');
  };

  const handleSaveProfile = (newUser: { name: string; title: string; email: string }) => {
    setUser(newUser);
    // Switch to home AND reopen the profile drawer to show changes
    handleViewChange('HOME');
    setIsProfileOpen(true); 
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const renderContent = () => {
    switch (currentView) {
      case 'HOME':
        return (
          <>
            <Hero setCurrentView={handleViewChange} />
            <div className="max-w-7xl mx-auto px-6 py-24">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
                <div>
                   <h2 className="text-sm tracking-[0.2em] uppercase text-gray-500 mb-6">我们的使命</h2>
                   <h3 className="text-4xl font-serif mb-6 leading-tight">连接艺术与商业的桥梁。</h3>
                   <p className="text-gray-600 leading-relaxed mb-8">
                     我们为希望在国际艺术界脱颖而出的专业人士提供最高水准的教育。从拍卖行到博物馆，我们的校友引领着整个行业。
                   </p>
                   <button onClick={() => handleViewChange('COURSES')} className="text-black border-b border-black pb-1 uppercase text-xs tracking-widest hover:opacity-60 transition-opacity">
                     探索我们的课程
                   </button>
                </div>
                <div className="relative h-[600px]">
                  <img src="https://picsum.photos/seed/art_student/800/1000" alt="Student" className="w-full h-full object-cover" />
                </div>
              </div>
              
              <div className="text-center mb-20">
                <h3 className="font-serif text-3xl italic mb-4">近期精选</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {COURSES.slice(0, 3).map(course => (
                  <CourseCard key={course.id} course={course} onAdd={addToCart} />
                ))}
              </div>
            </div>
          </>
        );
      case 'COURSES':
        // Filter courses by level based on Mind Map structure
        const entryCourses = COURSES.filter(c => c.level === '入门');
        const growthCourses = COURSES.filter(c => c.level === '进阶' || c.level === '专业');
        const eliteCourses = COURSES.filter(c => c.level === '尊享');

        return (
          <div className="bg-white min-h-screen">
             <div className="max-w-7xl mx-auto px-6 pt-8">
               <button 
                  onClick={() => handleViewChange('HOME')}
                  className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
               >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 transition-transform group-hover:-translate-x-1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                  </svg>
                  返回主页
               </button>
             </div>
            <SectionHeader title="学院课程体系" subtitle="Art Center x Education" />
            
            {/* 1.0 Art Literacy */}
            <CourseSection 
              title="1.0 艺术素养入门" 
              subtitle="LITERACY" 
              description="面向新中产家庭与泛艺术兴趣人群。从城市漫步到IP联名，轻松开启您的艺术之旅。"
              courses={entryCourses}
              onAdd={addToCart}
            />

            {/* 2.0 Growth System */}
            <CourseSection 
              title="2.0 艺术成长系统" 
              subtitle="GROWTH" 
              description="为高粘性家庭与艺术专业生打造。结合双轨课表与双师模式，提供从通识教育到策展实战的完整路径。"
              courses={growthCourses}
              onAdd={addToCart}
              isDark={true}
            />

            {/* 3.0 Assets & Circle */}
            <CourseSection 
              title="3.0 资产与圈层" 
              subtitle="LEGACY" 
              description="服务于高净值人群与家族办公室。聚焦艺术资产配置、税务规划与家族传承的私董会级课程。"
              courses={eliteCourses}
              onAdd={addToCart}
            />
          </div>
        );
      case 'EVENTS':
        return (
          <div className="bg-white min-h-screen">
             <div className="max-w-7xl mx-auto px-6 pt-8">
               <button 
                  onClick={() => handleViewChange('HOME')}
                  className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
               >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 transition-transform group-hover:-translate-x-1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                  </svg>
                  返回主页
               </button>
             </div>
             <SectionHeader title="活动日程" subtitle="独家尊享" />
             <div className="max-w-5xl mx-auto px-6 pb-24">
               {EVENTS.map(event => (
                 <EventCard key={event.id} event={event} onAdd={addToCart} />
               ))}
             </div>
          </div>
        );
      case 'EXPERIENCE':
        // Reuse EventCard but only show "Tickets" (Events)
        // We could filter specifically for 'offline space' if we had a subtype, for now we show all events as "Tickets"
        return (
           <div className="bg-white min-h-screen animate-fade-in">
             <TaobaoHeader 
               onBack={() => handleViewChange('SHOP')} 
               placeholder="搜索展览、美术馆或画廊..." 
             /> 
             <SectionHeader title="艺术体验空间" subtitle="EXHIBITIONS & SPACES" />
             <div className="max-w-5xl mx-auto px-6 pb-24">
               {EVENTS.map(event => (
                 <EventCard key={event.id} event={event} onAdd={addToCart} />
               ))}
             </div>
           </div>
        );
      case 'DIGITAL_COLLECTIBLES':
        const filteredItems = activeCollectionTab === 'ALL' 
          ? DIGITAL_ITEMS 
          : DIGITAL_ITEMS.filter(item => item.type === activeCollectionTab);

        return (
          <div className="bg-white min-h-screen">
             <div className="max-w-7xl mx-auto px-6 pt-8">
               <button 
                  onClick={() => handleViewChange('HOME')}
                  className="group flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
               >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 transition-transform group-hover:-translate-x-1">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                  </svg>
                  返回主页
               </button>
             </div>
             <SectionHeader title="我的数字藏品" subtitle="DIGITAL ASSETS & MEMORIES" />
             
             {/* Category Tab Nav */}
             <div className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-gray-100">
                <div className="max-w-4xl mx-auto px-4 flex justify-between md:justify-center md:gap-12 overflow-x-auto scrollbar-hide py-4">
                  {[
                    { id: 'ALL', label: '全部' },
                    { id: 'TICKET', label: '票根' },
                    { id: 'FIGURE', label: '手办' },
                    { id: 'BOOK', label: '订阅' },
                    { id: 'BADGE', label: '纪念徽章' },
                  ].map(tab => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveCollectionTab(tab.id as any)}
                      className={`whitespace-nowrap px-2 text-xs font-bold tracking-widest uppercase transition-colors relative ${
                        activeCollectionTab === tab.id ? 'text-black' : 'text-gray-400 hover:text-gray-600'
                      }`}
                    >
                      {tab.label}
                      {activeCollectionTab === tab.id && (
                        <div className="absolute -bottom-4 left-0 right-0 h-0.5 bg-black" />
                      )}
                    </button>
                  ))}
                </div>
             </div>

             {/* Content Grid */}
             <div className="max-w-6xl mx-auto px-6 py-12 pb-32">
                {filteredItems.length === 0 ? (
                  <div className="text-center py-20">
                     <div className="w-16 h-16 mx-auto bg-gray-50 rounded-full flex items-center justify-center mb-4">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-gray-300">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m8.25 3v6.75m0 0l-3-3m3 3l3-3M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                        </svg>
                     </div>
                     <p className="text-gray-400 text-sm">此分类下暂无藏品</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredItems.map(item => {
                      // Different card styles based on type
                      if (item.type === 'TICKET') {
                        return (
                          <div key={item.id} className="col-span-1 md:col-span-2 lg:col-span-1 bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col group hover:shadow-lg transition-shadow">
                            <div className="h-32 bg-gray-100 relative overflow-hidden">
                               <img src={item.image} alt={item.title} className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500" />
                               <div className="absolute inset-0 bg-black/20" />
                               <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 text-[10px] font-bold tracking-widest uppercase">
                                  {item.status}
                               </div>
                            </div>
                            <div className="p-6 flex justify-between items-center bg-white relative">
                               {/* Ticket Punch Circles */}
                               <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-gray-50 rounded-full border-r border-gray-200" />
                               <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-gray-50 rounded-full border-l border-gray-200" />
                               
                               <div className="flex-1 pr-4">
                                  <h3 className="font-serif text-lg leading-tight mb-2">{item.title}</h3>
                                  <p className="text-xs text-gray-500 uppercase tracking-wider">{item.subtitle}</p>
                               </div>
                               <div className="w-12 h-12 bg-black text-white flex items-center justify-center rounded">
                                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 6.75h.75v.75h-.75v-.75zM6.75 16.5h.75v.75h-.75v-.75zM16.5 6.75h.75v.75h-.75v-.75zM13.5 13.5h.75v.75h-.75v-.75zM13.5 19.5h.75v.75h-.75v-.75zM19.5 13.5h.75v.75h-.75v-.75zM19.5 19.5h.75v.75h-.75v-.75zM16.5 16.5h.75v.75h-.75v-.75z" />
                                  </svg>
                               </div>
                            </div>
                          </div>
                        );
                      } else if (item.type === 'BADGE') {
                         return (
                           <div key={item.id} className="flex flex-col items-center text-center group cursor-pointer">
                              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gray-50 border border-gray-100 p-1 mb-4 relative group-hover:scale-105 transition-transform duration-300">
                                 <img src={item.image} className="w-full h-full object-cover rounded-full" />
                                 <div className="absolute inset-0 rounded-full border-[6px] border-black/5" />
                                 {item.meta && (
                                   <div className="absolute -bottom-2 bg-black text-white text-[10px] px-2 py-0.5 rounded-full uppercase tracking-widest">
                                     {item.meta}
                                   </div>
                                 )}
                              </div>
                              <h3 className="font-serif text-lg">{item.title}</h3>
                              <p className="text-xs text-gray-400 mt-1">{item.subtitle}</p>
                           </div>
                         )
                      } else {
                        // Figures and Books
                        return (
                          <div key={item.id} className="group cursor-pointer">
                            <div className="relative aspect-[3/4] bg-gray-100 mb-4 overflow-hidden">
                               <img src={item.image} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                               <div className="absolute top-2 left-2 flex gap-2">
                                  <span className="bg-black text-white text-[10px] px-2 py-1 uppercase tracking-widest font-bold">
                                    {item.type === 'FIGURE' ? '3D ASSET' : 'E-BOOK'}
                                  </span>
                                  <span className="bg-white/90 text-black text-[10px] px-2 py-1 uppercase tracking-widest font-bold">
                                    {item.meta}
                                  </span>
                               </div>
                            </div>
                            <h3 className="font-serif text-lg leading-tight mb-1">{item.title}</h3>
                            <p className="text-xs text-gray-400 uppercase tracking-wider">{item.subtitle}</p>
                          </div>
                        )
                      }
                    })}
                  </div>
                )}
             </div>
          </div>
        );
      case 'SHOP':
        return <ShopView addToCart={addToCart} onNavigate={handleViewChange} />;
      case 'PROFILE_EDIT':
        return (
          <EditProfileView 
            user={user} 
            onSave={handleSaveProfile} 
            onCancel={() => {
              // Return to home and reopen profile drawer
              handleViewChange('HOME');
              setIsProfileOpen(true);
            }} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Conditionally hide Navbar in Shop/Experience view because it has its own header */}
      {currentView !== 'SHOP' && currentView !== 'EXPERIENCE' && currentView !== 'DIGITAL_COLLECTIBLES' && (
        <Navbar 
          currentView={currentView} 
          setCurrentView={handleViewChange} 
          cartCount={cartCount} 
          toggleCart={() => setIsCartOpen(true)}
        />
      )}
      
      <main className="animate-fade-in pb-20 md:pb-0">
        {renderContent()}
      </main>

      {/* Cart Icon for Shop/Experience View (Floating) */}
      {(currentView === 'SHOP' || currentView === 'EXPERIENCE') && (
        <button 
          onClick={() => setIsCartOpen(true)}
          className="fixed top-24 right-4 z-40 bg-black text-white p-3 rounded-full shadow-xl"
        >
          <div className="relative">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-white text-black text-[10px] w-5 h-5 flex items-center justify-center rounded-full border border-gray-200">
                {cartCount}
              </span>
            )}
          </div>
        </button>
      )}

      {currentView !== 'PROFILE_EDIT' && currentView !== 'SHOP' && currentView !== 'EXPERIENCE' && currentView !== 'DIGITAL_COLLECTIBLES' && <Footer />}
      <ArtAdvisor />
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart} 
        onRemove={removeFromCart}
        total={cartTotal}
      />
      <AuthModal 
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLogin={handleLoginSuccess}
      />
      <ProfileDrawer 
        isOpen={isProfileOpen} 
        onClose={() => setIsProfileOpen(false)} 
        onLogout={handleLogout}
        onEditProfile={handleEditProfile}
        user={user}
      />
      
      <BottomNav 
        currentView={currentView}
        setCurrentView={handleViewChange}
        onProfileClick={handleAuthClick}
      />
    </div>
  );
}