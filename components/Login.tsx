import React, { useState } from 'react';
import { Screen } from '../types';
import { COLORS } from '../constants';

interface LoginProps {
  onLoginSuccess: () => void;
}

const Login: React.FC<LoginProps> = ({ onLoginSuccess }) => {
  const [username, setUsername] = useState('luoyuan881105');
  const [password, setPassword] = useState('123456');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    // Simulate Network Request
    setTimeout(() => {
      if (username === 'luoyuan881105' && password === '123456') {
        onLoginSuccess();
      } else {
        setError("档案访问权限受限，请核对信息");
        setIsLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen w-full relative px-6">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/433/1080/1920?grayscale" 
          alt="School Building" 
          className="w-full h-full object-cover opacity-30" 
        />
        <div className="absolute inset-0 bg-[#1A1A2E]/80 mix-blend-multiply"></div>
      </div>

      <div className="glass-panel z-10 w-full max-w-md p-8 rounded-2xl border-t border-[#D4AF37]/50 relative overflow-hidden">
        {/* Decorative scanning line */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-[#A5F3FC] opacity-50 shadow-[0_0_10px_#A5F3FC]"></div>

        <div className="text-center mb-8">
            <h1 className="text-3xl font-serif text-[#D4AF37] mb-2 font-bold gold-glow">元承久</h1>
            <p className="text-[#A5F3FC]/70 text-xs tracking-[0.2em] uppercase">Digital Archival Heritage</p>
            <p className="text-white/50 text-xs mt-4">北京四中数字校史馆</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[#D4AF37] text-xs uppercase tracking-wider block">ID 档案号</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-black/40 border border-[#A5F3FC]/20 text-[#A5F3FC] px-4 py-3 rounded text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-[#D4AF37] text-xs uppercase tracking-wider block">Access Key 密钥</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-black/40 border border-[#A5F3FC]/20 text-[#A5F3FC] px-4 py-3 rounded text-sm focus:outline-none focus:border-[#D4AF37] transition-colors"
            />
          </div>

          {error && (
            <div className="text-red-400 text-xs bg-red-900/20 p-2 rounded border border-red-500/30 text-center animate-pulse">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-4 rounded font-bold tracking-widest uppercase transition-all duration-300 relative overflow-hidden group ${
              isLoading ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : 'bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]'
            }`}
          >
             <span className="relative z-10">{isLoading ? '接入中...' : '安全接入'}</span>
             <div className="absolute inset-0 bg-[#D4AF37] transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 opacity-10"></div>
          </button>
        </form>
      </div>
      
      <div className="z-10 mt-8 text-center opacity-40">
        <p className="text-[10px] text-[#A5F3FC]">SECURE CONNECTION ESTABLISHED</p>
        <p className="text-[10px] font-mono mt-1">V 2.5.0 build 2025</p>
      </div>
    </div>
  );
};

export default Login;
