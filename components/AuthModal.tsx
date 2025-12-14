import React, { useState, useEffect } from 'react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setIsLogin(true);
      setMessage('');
      setLoading(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    // Simulate API delay
    setTimeout(() => {
      setLoading(false);
      if (!isLogin) {
        // Registration Logic
        setIsLogin(true);
        setMessage('注册成功！请使用新账户登录。');
      } else {
        // Login Logic
        onLogin();
      }
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" onClick={onClose} />
      <div className="relative bg-white w-full max-w-md p-8 md:p-12 shadow-2xl animate-fade-in-up">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-black transition-colors"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="text-center mb-8">
          <h2 className="font-serif text-3xl mb-2">{isLogin ? '欢迎归来' : '加入会员'}</h2>
          <p className="text-gray-500 text-sm tracking-wide uppercase">ArtVenture</p>
        </div>

        {message && (
          <div className="mb-6 p-3 bg-green-50 text-green-800 text-xs text-center border border-green-100 uppercase tracking-wide">
            {message}
          </div>
        )}

        <form className="space-y-6" onSubmit={handleSubmit}>
          {!isLogin && (
            <div>
              <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">姓名</label>
              <input required type="text" className="w-full border-b border-gray-300 py-2 focus:border-black focus:outline-none transition-colors" placeholder="您的姓名" />
            </div>
          )}
          <div>
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">邮箱</label>
            <input required type="email" className="w-full border-b border-gray-300 py-2 focus:border-black focus:outline-none transition-colors" placeholder="example@artventure.com" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">密码</label>
            <input required type="password" className="w-full border-b border-gray-300 py-2 focus:border-black focus:outline-none transition-colors" placeholder="••••••••" />
          </div>

          <button 
            disabled={loading}
            className="w-full bg-black text-white py-4 text-sm uppercase tracking-widest hover:bg-gray-800 transition-colors mt-8 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? '处理中...' : (isLogin ? '登录' : '创建账户')}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button
            onClick={() => {
              setIsLogin(!isLogin);
              setMessage('');
            }}
            className="text-xs text-gray-500 hover:text-black underline decoration-1 underline-offset-4 transition-colors"
          >
            {isLogin ? '还没有账户？立即注册' : '已有账户？立即登录'}
          </button>
        </div>
      </div>
    </div>
  );
};